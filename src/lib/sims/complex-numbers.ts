import { makeGuess } from '../guess.ts';
// Integer-coordinate complex numbers, with exact arithmetic for the calculator.
import { defaults, runMathLab, parseComplexParts, type MathLab } from './math-lab.ts';

export type Gaussian = { re: bigint; im: bigint };

export function parseGaussian(text: string, label: string, bound?: bigint): Gaussian {
  const [re, im] = parseComplexParts(text, label, 12, true, bound);
  return { re, im };
}

export const addGaussian = (z: Gaussian, w: Gaussian): Gaussian => ({ re: z.re + w.re, im: z.im + w.im });
export const mulGaussian = (z: Gaussian, w: Gaussian): Gaussian =>
  ({ re: z.re * w.re - z.im * w.im, im: z.re * w.im + z.im * w.re });
export const conjGaussian = (z: Gaussian): Gaussian => ({ re: z.re, im: -z.im });
export const modulusSquared = (z: Gaussian): bigint => z.re * z.re + z.im * z.im;

function integerSqrt(n: bigint): bigint {
  if (n < 2n) return n;
  let x = n, next = (x + 1n) / 2n;
  while (next < x) {
    x = next;
    next = (x + n / x) / 2n;
  }
  return x;
}

export function exactModulus(z: Gaussian): string {
  const n = modulusSquared(z), root = integerSqrt(n);
  return root * root === n ? root.toString() : `√(${n})`;
}

export function formatGaussian(z: Gaussian): string {
  if (z.im === 0n) return String(z.re);
  const mag = z.im < 0n ? -z.im : z.im;
  const term = (mag === 1n ? '' : String(mag)) + 'i';
  return z.re === 0n ? (z.im < 0n ? '-' : '') + term : z.re + (z.im < 0n ? ' - ' : ' + ') + term;
}

export const mathLab: MathLab = {
  controls: [
    { key: 'z', label: 'Complex number z', initial: '3+4i', hint: 'Enter a complex integer such as 3+4i or -i.' },
    { key: 'w', label: 'Complex number w', initial: '1+i', hint: 'Enter a complex integer such as 1+i.' },
  ],
  run: values => {
    const z = parseGaussian(values.z, 'z'), w = parseGaussian(values.w, 'w');
    return [
      { label: 'z + w', value: formatGaussian(addGaussian(z, w)) },
      { label: 'zw', value: formatGaussian(mulGaussian(z, w)) },
      { label: 'Conjugate of z', value: formatGaussian(conjGaussian(z)) },
      { label: 'Conjugate of w', value: formatGaussian(conjGaussian(w)) },
      { label: 'Modulus of z', value: exactModulus(z) },
      { label: 'Modulus of w', value: exactModulus(w) },
      { label: 'Arithmetic', value: 'Exact; a square root left as √(n) is not rounded.' },
    ];
  },
};

const guessValue = runMathLab(mathLab, defaults(mathLab)).find(row => row.label === "zw")?.value;
const guessChoices = ["7 + 7i", "-1 + 7i", "3 + 4i"] as const;
export const guess = makeGuess({
  question: "What is (3 + 4i)(1 + i)?",
  choices: guessChoices,
  answer: guessChoices.findIndex(choice => choice === guessValue),
  why: "With the starting complex numbers, the cross terms give 7i and the product 4i² subtracts 4 from 3.",
});
