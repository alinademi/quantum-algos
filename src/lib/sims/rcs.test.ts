import test from 'node:test';
import assert from 'node:assert/strict';
import { guess, lab } from './rcs.ts';
import { probs } from '../quantum.ts';

test('guess matches the independent starting example', () => {
  assert.equal(guess.choices[guess.answer], 'No, some have zero probability');
  const p=probs(lab.run({seed:'1',layers:'1'}).at(-1)!.state!);
  assert.ok(Math.abs(p[0]-Math.cos(Math.PI/16)**4/2)<1e-10);
  assert.equal(p[1],0);
});
