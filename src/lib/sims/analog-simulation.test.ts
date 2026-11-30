import test from 'node:test';
import assert from 'node:assert/strict';
import { guess } from './analog-simulation.ts';

test('guess matches the independent starting example', () => {
  assert.equal(guess.choices[guess.answer], 'None');
});
