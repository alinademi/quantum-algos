// A worked one-time pad. The user enters sample keys; this is not a key generator.
import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, InputError, type MathLab } from './math-lab.ts';

function bitString(value: string, field: string): string {
  if (!/^[01]{1,128}$/.test(value))
    throw new InputError(field + ': enter 1 to 128 bits (0 or 1 only).');
  return value;
}
function xor(a: string, b: string): string {
  return [...a].map((bit, j) => bit === b[j] ? '0' : '1').join('');
}
export function padExample(first: string, second: string, key: string) {
  const m1 = bitString(first, 'First message'), m2 = bitString(second, 'Second message');
  const k = bitString(key, 'Pad');
  if (m1.length !== m2.length || k.length !== m1.length)
    throw new InputError('Both messages and the pad must have the same number of bits.');
  const c1 = xor(m1, k), c2 = xor(m2, k);
  return {
    c1, c2, recovered: xor(c1, k), reusedLeak: xor(c1, c2),
    messageXor: xor(m1, m2), alternativeKey: xor(c1, m2),
    compatibleKeys: (2n ** BigInt(m1.length)).toString(),
  };
}

export const mathLab: MathLab = {
  controls: [
    { key: 'first', label: 'First message (bits)', initial: '1011', hint: 'Use a made-up message of 1 to 128 bits.' },
    { key: 'second', label: 'Second message (bits)', initial: '0101', hint: 'Same length as the first message.' },
    { key: 'key', label: 'Sample pad (bits)', initial: '1100', hint: 'Same length as both messages. Never enter a real secret.' },
  ],
  run: ({first, second, key}) => {
    const result = padExample(first, second, key);
    return [
      { label: 'First ciphertext C1', value: result.c1 },
      { label: 'Decrypt C1 with the pad', value: result.recovered },
      { label: 'Possible pads for C1 alone (one per possible message)', value: result.compatibleKeys },
      { label: 'Pad that would decrypt C1 to the second message', value: result.alternativeKey },
      { label: 'Second ciphertext C2, if the pad is reused (unsafe)', value: result.c2 },
      { label: 'C1 XOR C2', value: result.reusedLeak },
      { label: 'First message XOR second message', value: result.messageXor },
    ];
  },
};

const guessValue = runMathLab(mathLab, defaults(mathLab)).find(row => row.label === 'C1 XOR C2')?.value;
const choices = ['1100', '1110', '0000'] as const;
export const guess = makeGuess({
  question: 'Reuse pad 1100 for messages 1011 and 0101. What is the XOR of the two ciphertexts?',
  choices,
  answer: choices.findIndex(choice => choice === guessValue),
  why: 'With the starting messages and pad, taking the XOR of both ciphertexts cancels the pad. Their XOR is exactly the XOR of the two messages.',
});
