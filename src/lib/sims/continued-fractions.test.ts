import test from 'node:test';
import assert from 'node:assert/strict';
import { guess, continuedFraction, convergents, closestFraction, floorDiv, mathLab } from './continued-fractions.ts';
import { defaults, runMathLab } from './math-lab.ts';
import { orderOrbit } from './modular-arithmetic.ts';

const f = (numerator: bigint, denominator: bigint) => ({ numerator, denominator });
const abs = (n: bigint) => n < 0n ? -n : n;
function coprime(p: bigint, q: bigint) {
  for (let k = 2n; k <= q; k++) if (p % k === 0n && q % k === 0n) return false;
  return true;
}
function backward(a: bigint[]) {
  let n = a[a.length - 1], d = 1n;
  for (let k = a.length - 2; k >= 0; k--) [n, d] = [a[k] * n + d, n];
  return f(n, d);
}
function equal(n: bigint, d: bigint, p: bigint, q: bigint) { return n * q === p * d; }

test('worked fractions, negative floor, integer and zero cases, alternate ending', () => {
  assert.deepEqual(continuedFraction(7n, 3n), [2n, 3n]);
  assert.deepEqual(continuedFraction(-7n, 3n), [-3n, 1n, 2n]);
  assert.equal(floorDiv(-7n, 3n), -3n);
  assert.deepEqual(continuedFraction(21n, 7n), [3n]);
  assert.deepEqual(continuedFraction(0n, 123n), [0n]);
  assert.deepEqual(convergents([2n, 2n, 1n]).at(-1), f(7n, 3n));
  const c = continuedFraction(171n, 1024n);
  assert.deepEqual(c, [0n, 5n, 1n, 84n, 2n]);
  assert.deepEqual(convergents(c), [f(0n, 1n), f(1n, 5n), f(1n, 6n), f(85n, 509n), f(171n, 1024n)]);
  assert.equal(abs(171n * 6n - 1024n) * 3072n, 1024n * 6n);
  assert.deepEqual(continuedFraction(2n,7n), [0n,3n,2n]);
  assert.deepEqual(convergents([0n,3n,2n]), [f(0n,1n),f(1n,3n),f(2n,7n)]);
  assert.deepEqual(closestFraction(2n,7n,2n), f(1n,2n));
});

test('every prefix evaluated backwards, recurrence, determinant, reduced denominators, exact endpoint and approximation', () => {
  for (let n = -32n; n <= 32n; n++) for (let d = 1n; d <= 32n; d++) {
    const a = continuedFraction(n,d), c = convergents(a);
    assert.ok(a.slice(1).every(t => t > 0n));
    if (a.length > 1) assert.ok(a.at(-1)! >= 2n);
    const end = c.at(-1)!;
    assert.ok(equal(n,d,end.numerator,end.denominator));
    for (let k = 0; k < c.length; k++) {
      const { numerator:p, denominator:q } = c[k];
      assert.deepEqual(c[k], backward(a.slice(0,k+1)));
      const prev = k === 0 ? f(1n,0n) : c[k-1];
      assert.equal(p * prev.denominator - prev.numerator * q, k % 2 ? 1n : -1n);
      assert.ok(q > 0n && coprime(p,q));
      assert.ok(abs(n*q-p*d)*q < d); // |x-p/q| < 1/q^2
    }
  }
});

test('strict Legendre condition for reduced nearby fractions and equality counterexample', () => {
  for (let n = -12n; n <= 12n; n++) for (let d = 1n; d <= 15n; d++) {
    const c = convergents(continuedFraction(n,d));
    for (let q = 1n; q <= 15n; q++) {
      // Search a full bracket around qx, independent of floorDiv.
      for (let p = n*q/d-2n; p <= n*q/d+2n; p++)
        if (coprime(p,q) && 2n * abs(n*q-p*d)*q < d) assert.ok(c.some(x=>equal(p,q,x.numerator,x.denominator)));
    }
  }
  assert.equal(2n * abs(1n-2n),2n);
  assert.ok(!convergents(continuedFraction(1n,2n)).some(x=>equal(1n,1n,x.numerator,x.denominator)));
});

test('nearest bounded fraction agrees with exhaustive independent search of many reduced candidates and both tie rules', () => {
  for (let n = -9n; n <= 9n; n++) for (let d = 1n; d <= 12n; d++) {
    for (let max = 1n; max <= 10n; max++) {
      const best = closestFraction(n,d,max);
      assert.ok(best.denominator>0n && best.denominator<=max && coprime(best.numerator,best.denominator));
      // Numerator range includes x*q plus at least one integer on either side.
      for (let q = 1n; q <= max; q++) for (let p = -10n*q; p <= 10n*q; p++) {
        if (!coprime(p,q)) continue;
        const lhs = abs(n*best.denominator-best.numerator*d)*q;
        const rhs = abs(n*q-p*d)*best.denominator;
        assert.ok(lhs <= rhs);
        if (lhs === rhs) {
          assert.ok(best.denominator <= q);
          if (best.denominator === q) assert.ok(best.numerator <= p);
        }
      }
    }
  }
  assert.deepEqual(closestFraction(1n,2n,1n),f(0n,1n));
  assert.deepEqual(closestFraction(-1n,2n,1n),f(-1n,1n));
  assert.deepEqual(closestFraction(1n,4n,2n),f(0n,1n));
});

test('Shor candidate: good sample with coprime numerator, bad reduced sample and nonminimal multiple', () => {
  const orbit = orderOrbit(2n,21n);
  assert.deepEqual(orbit,[1n,2n,4n,8n,16n,11n,1n]);
  assert.equal(orbit.length-1,6);
  assert.deepEqual(closestFraction(171n,1024n,21n),f(1n,6n));
  assert.ok(abs(171n*6n-1024n)*72n < 1024n*6n);
  const bad = closestFraction(341n,1024n,21n);
  assert.deepEqual(bad,f(1n,3n));
  assert.ok(equal(2n,6n,bad.numerator,bad.denominator));
  assert.equal(2n**bad.denominator%21n,8n);
  assert.equal(2n**12n%21n,1n); // successful check but not the least order
});

test('large exact integer arithmetic, default lab readouts, malformed and out-of-range input',()=>{
  const huge = 10n**38n+127n;
  const a = continuedFraction(-huge,137n);
  const c = convergents(a).at(-1)!;
  assert.ok(equal(-huge,137n,c.numerator,c.denominator));
  const rows=runMathLab(mathLab,defaults(mathLab)).map(row=>row.value);
  assert.deepEqual(rows,['171/1024','[0; 5, 1, 84, 2]','0/1 → 1/5 → 1/6 → 85/509 → 171/1024','1/6','1/3072','Yes']);
  assert.equal(runMathLab(mathLab,{num:'2',den:'7',limit:'2'}).at(-1)?.value,'No');
  assert.deepEqual(closestFraction(0n,1n,10_000n),f(0n,1n));
  assert.throws(()=>continuedFraction(1n,0n));
  assert.throws(()=>continuedFraction(1n,-1n));
  assert.throws(()=>convergents([]));
  assert.throws(()=>convergents([1n,0n]));
  assert.throws(()=>closestFraction(1n,2n,0n));
  assert.throws(()=>closestFraction(1n,2n,10_001n));
  const invalidValues: Record<string, string>[] = [{num:'1.5'}, {num:'1'.repeat(41)}, {den:'0'}, {limit:'-1'}, {limit:'10001'}];
  for (const bad of invalidValues)
    assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),...bad}));
});

test('guess agrees with the independently calculated starting example', () => {
  assert.equal(guess.choices[guess.answer], "1/6");
});
