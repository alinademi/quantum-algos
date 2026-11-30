import test from 'node:test';
import assert from 'node:assert/strict';
import { guess, lab } from './dqi.ts';

test('guess matches the independent starting example', () => {
  assert.equal(guess.choices[guess.answer], '00');
  const p=lab.run({b:'000',a:'0.25'}).at(-1)!.distribution!.p;
  [49,9,9,9].forEach((w,i)=>assert.ok(Math.abs(p[i]-w/76)<1e-10));
});
