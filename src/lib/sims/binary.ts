import { makeGuess } from '../guess.ts';
// Exact binary arithmetic for strings of bits. The leftmost bit carries
// the largest place value, in the same order as the simulator's basis labels.
import { defaults, runMathLab, InputError, type MathLab } from './math-lab.ts';

const MAX_BITS = 128;
function bits(value: string, label = 'bit string'): string {
  if (!/^[01]+$/.test(value) || value.length > MAX_BITS)
    throw new InputError('Enter a '+label+' of 1 to 128 digits, using only 0 and 1.');
  return value;
}

export function readBinary(value: string): bigint {
  return [...bits(value)].reduce((acc, bit) => 2n * acc + BigInt(bit), 0n);
}

export function nextBinary(value: string): string {
  return (readBinary(value) + 1n).toString(2).padStart(value.length, '0');
}

export function compareBits(left: string, right: string): { xor: string; products: string; dot: number } {
  const a = bits(left, 'bit string A'), b = bits(right, 'bit string B');
  if (a.length !== b.length) throw new InputError('Bit strings A and B must have the same length.');
  const xor = [...a].map((x, j) => x === b[j] ? '0' : '1').join('');
  const products = [...a].map((x, j) => x === '1' && b[j] === '1' ? '1' : '0').join('');
  const dot = [...products].reduce((acc, x) => acc ^ Number(x), 0);
  return { xor, products, dot };
}

export const mathLab: MathLab = {
  controls: [
    { key: 'a', label: 'Bit string A', initial: '101', hint: 'Use 1 to 128 binary digits. Counting up may add one digit.' },
    { key: 'b', label: 'Bit string B', initial: '110', hint: 'Use the same number of digits as A.' },
  ],
  run: ({ a, b }) => {
    const { xor, products, dot } = compareBits(a, b);
    return [
      { label: 'A in base ten', value: String(readBinary(a)) },
      { label: 'B in base ten', value: String(readBinary(b)) },
      { label: 'Count one higher than A (binary)', value: nextBinary(a) },
      { label: 'A XOR B (different bits)', value: xor },
      { label: 'Bit-by-bit products (shared ones)', value: products },
      { label: 'A dot B mod 2 (parity of products)', value: String(dot) },
    ];
  },
};

const guessValue = runMathLab(mathLab, defaults(mathLab)).find(row => row.label === "A XOR B (different bits)")?.value;
const guessChoices = ["011", "100", "111"] as const;
export const guess = makeGuess({
  question: "What is 101 XOR 110?",
  choices: guessChoices,
  answer: guessChoices.findIndex(choice => choice === guessValue),
  why: "In the starting strings A = 101 and B = 110, XOR marks the two positions where the bits differ.",
});
