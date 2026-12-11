import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { makeGuess } from './guess.ts';

const ok = { question: 'Q?', choices: ['a', 'b'], answer: 1, why: 'Because.' };

test('a valid guess passes', () => assert.deepEqual(makeGuess(ok), ok));

test('bad guesses are rejected', () => {
  for (const g of [
    { ...ok, question: ' ' }, { ...ok, why: '' }, { ...ok, choices: ['a'] }, { ...ok, choices: ['a', 'b', 'c', 'd', 'e'] },
    { ...ok, choices: ['a', 'a'] }, { ...ok, choices: ['a', ''] }, { ...ok, answer: 2 }, { ...ok, answer: -1 }, { ...ok, answer: 0.5 },
  ]) assert.throws(() => makeGuess(g));
});

test('every <Guess> in a lesson takes its data from a sim, never inline', () => {
  for (const f of readdirSync('src/content/stops').filter((f) => f.endsWith('.mdx'))) {
    const src = readFileSync('src/content/stops/' + f, 'utf8');
    for (const [tag] of src.matchAll(/<Guess\b[^>]*>/g)) assert.match(tag, /^<Guess \{\.\.\.\w+\} \/>$/, f + ': use <Guess {...guess} /> from the sim');
  }
});

test('Given sparse or visually duplicate choices, When validating, Then reject absent and ambiguous answers', () => {
  for (const choices of [Array(2), ['a', ,] as string[], ['a',' a '], ['a b','a\t\n  b'], ['a\u00a0b','a b'], ['a', undefined] as unknown as string[]])
    assert.throws(() => makeGuess({...ok, choices}), /Invalid guess/);
  const inherited=Array(2);Object.setPrototypeOf(inherited,Object.assign(Object.create(Array.prototype),{0:'a',1:'b'}));
  assert.throws(()=>makeGuess({...ok,choices:inherited}),/Invalid guess/);
  const valid={...ok,choices:['a  b','a c']};assert.strictEqual(makeGuess(valid),valid);
});
