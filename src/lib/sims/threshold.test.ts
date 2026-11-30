import test from 'node:test';
import assert from 'node:assert/strict';
import { majorityFailure, distances, mathLab, guess } from './threshold.ts';
import { defaults, runMathLab } from './math-lab.ts';

test('exact majority failure agrees with independent enumeration of all error strings', () => {
  for (const d of distances) for (let p = 0; p <= 100; p++) {
    let weight = 0n, all = 0n;
    for (let i = 0; i < 2 ** d; i++) {
      const flips = i.toString(2).replaceAll('0','').length;
      const mass = BigInt(p) ** BigInt(flips) * BigInt(100-p) ** BigInt(d-flips);
      all += mass;
      if (flips > d/2) weight += mass;
    }
    const f = majorityFailure(d,p);
    assert.equal(f.numerator * all, weight * f.denominator);
    assert.ok(f.numerator >= 0n && f.numerator <= f.denominator);
  }
});
test('threshold of this fixed decoder: below, at, above and endpoints', () => {
  assert.deepEqual(majorityFailure(3,10), {numerator:7n,denominator:250n});
  for (const p of [0,10,25,50,75,90,100]) {
    const rows=runMathLab(mathLab,{p:String(p)});
    const want=p===0||p===50||p===100?'Unchanged':p<50?'Falls':'Rises';
    assert.equal(rows.find(r=>r.label==='Error as length grows')?.value,want);
    for (const d of distances) {
      const a=majorityFailure(d,p), b=majorityFailure(d,100-p);
      assert.equal(a.numerator*b.denominator+b.numerator*a.denominator,a.denominator*b.denominator);
    }
  }
  assert.equal(guess.choices[guess.answer],'Falls');
  assert.throws(()=>majorityFailure(2,10));
  assert.throws(()=>majorityFailure(3,-1));
  assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),p:'1.5'}));
});
