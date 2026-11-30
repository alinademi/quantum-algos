// Integer-coordinate complex numbers, with exact arithmetic for the calculator.
import { InputError, type MathLab } from './math-lab.ts';

export type Gaussian = { re: bigint; im: bigint };

export function parseGaussian(text: string, label: string): Gaussian {
  const match = /^\s*([+-]?\d{1,12})\s*,\s*([+-]?\d{1,12})\s*$/.exec(text);
  if (!match) throw new InputError('Enter ' + label + ' as real, imaginary, using two integers of up to 12 digits.');
  return { re: BigInt(match[1]), im: BigInt(match[2]) };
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

export const formatGaussian = (z: Gaussian) =>
  `${z.re} ${z.im < 0n ? '−' : '+'} ${z.im < 0n ? -z.im : z.im}i`;

export const mathLab: MathLab = {
  controls: [
    { key: 'z', label: 'Complex number z', initial: '3, 4', hint: 'Enter real, imaginary as two integers.' },
    { key: 'w', label: 'Complex number w', initial: '1, 1', hint: 'Enter real, imaginary as two integers.' },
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
