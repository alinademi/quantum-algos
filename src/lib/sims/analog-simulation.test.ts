import test from 'node:test';
import assert from 'node:assert/strict';
import { guess, lab } from './analog-simulation.ts';

test('guess matches the independent starting example', () => {
  assert.equal(guess.choices[guess.answer], '1/2');
  const rows=lab.run({J:'1',delta:'2',t:'1'})[0].rows!;
  assert.equal(rows.find(r=>r.label==='Maximum possible transfer')!.value,'0.5');
});
