import test from 'node:test';
import assert from 'node:assert/strict';
import { lessonFaq } from './faq.ts';

const myth = (claim: string) => ({ claim, truth: 'The truth.' });

test('a lesson gives two questions built from its title, answer and myth', () => {
  assert.deepEqual(lessonFaq('Hadamard', 'It makes a superposition.', myth('H is random.')), [
    { q: 'What is Hadamard?', a: 'It makes a superposition.' },
    { q: 'Is it true that H is random?', a: 'The truth.' },
  ]);
});

test('only the final period of the claim is removed', () => {
  assert.equal(lessonFaq('X', 'a', myth('Use e.g. one. Or two.'))[1].q, 'Is it true that Use e.g. one. Or two?');
});

test('a claim that does not end in a period keeps its own ending', () => {
  assert.equal(lessonFaq('X', 'a', myth('Is it fast?'))[1].q, 'Is this true: Is it fast?');
  assert.equal(lessonFaq('X', 'a', myth('It is fast!'))[1].q, 'Is this true: It is fast!?');
  assert.equal(lessonFaq('X', 'a', myth('It is fast'))[1].q, 'Is this true: It is fast?');
});

test('empty text is rejected', () => {
  assert.throws(() => lessonFaq('', 'a', myth('b.')));
  assert.throws(() => lessonFaq('X', ' ', myth('b.')));
  assert.throws(() => lessonFaq('X', 'a', { claim: 'b.', truth: '' }));
});
