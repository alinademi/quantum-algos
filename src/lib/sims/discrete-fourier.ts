import { makeGuess } from '../guess.ts';
// Normalized positive-exponent DFT and independent radix-two FFT.
// Count only sum operations before normalization, with twiddle factors supplied.
import { defaults, runMathLab, InputError, type MathLab } from './math-lab.ts';
import { c, add, sub, mul, scale, expi, norm2, abs, type C } from '../quantum.ts';
import { parseComplex, lengthSquared } from './vectors.ts';

export const isPowerOfTwo = (n: number) => Number.isSafeInteger(n) && n > 0 && (BigInt(n) & (BigInt(n) - 1n)) === 0n;

function validate(x: C[]) {
  if (x.length < 1 || x.length > 16) throw new InputError('The list must have from 1 to 16 entries.');
  if (x.some(z => !Number.isFinite(z.re) || !Number.isFinite(z.im)))
    throw new InputError('All parts must be finite numbers.');
}

export function directDFT(x: C[], inverse = false) {
  validate(x);
  const n = x.length, sign = inverse ? -1 : 1;
  let multiplies = 0, adds = 0;
  const values = Array.from({ length: n }, (_, k) => {
    let sum = mul(x[0], c(1)); multiplies++;
    for (let j = 1; j < n; j++) {
      sum = add(sum, mul(x[j], expi(sign * 2 * Math.PI * ((j * k) % n) / n)));
      multiplies++; adds++;
    }
    return scale(sum, 1 / Math.sqrt(n));
  });
  if (values.some(z => !Number.isFinite(z.re) || !Number.isFinite(z.im)))
    throw new InputError('The transform exceeded the numerical range.');
  return { values, multiplies, adds, normalization: n };
}

export function radixTwoFFT(x: C[], inverse = false) {
  validate(x);
  if (!isPowerOfTwo(x.length)) throw new InputError('The radix-two FFT needs a power-of-two length.');
  let multiplies = 0, adds = 0;
  const sign = inverse ? -1 : 1;
  function recurse(v: C[]): C[] {
    const n = v.length;
    if (n === 1) return [v[0]];
    const e = recurse(v.filter((_, j) => j % 2 === 0)), o = recurse(v.filter((_, j) => j % 2 === 1));
    const w: C[] = new Array(n);
    for (let k = 0; k < n / 2; k++) {
      const t = mul(expi(sign * 2 * Math.PI * k / n), o[k]);
      w[k] = add(e[k], t);
      w[k + n / 2] = sub(e[k], t);
      multiplies++; adds += 2;
    }
    return w;
  }
  const n = x.length;
  const values = recurse(x).map(z => scale(z, 1 / Math.sqrt(n)));
  if (values.some(z => !Number.isFinite(z.re) || !Number.isFinite(z.im)))
    throw new InputError('The transform exceeded the numerical range.');
  return { values, multiplies, adds, normalization: n };
}

const fmt = (x: number) => Number(x.toFixed(10)).toString();
const ztext = (z: C) => fmt(z.re) + (z.im < 0 && fmt(z.im) !== '0' ? ' - ' : ' + ') + fmt(Math.abs(z.im)) + 'i';
const list = (x: C[]) => '≈ [' + x.map(ztext).join(', ') + ']';
export const maxDifference = (a: C[], b: C[]) => Math.max(...a.map((z, j) => abs(sub(z, b[j]))));

export const mathLab: MathLab = {
  controls: [
    { key: 'x', label: 'Input list', initial: '1, -1, 1, -1', hint: '1 to 16 comma-separated entries such as 3 or 1-2i. Whole-number real and imaginary parts between −100 and 100.' },
  ],
  run: ({ x }) => {
    const parts = x.split(',');
    if (parts.length > 16) throw new InputError('Enter at most 16 entries separated by commas.');
    const exact = parts.map((value, j) => parseComplex(value, 'Entry ' + (j + 1)));
    if (exact.flat().some(x => x < -100n || x > 100n)) throw new InputError('All real and imaginary parts must be between −100 and 100.');
    const input = exact.map(([re, im]) => c(Number(re), Number(im)));
    const dft = directDFT(input), back = directDFT(dft.values, true);
    const rows = [
      { label: 'Transform length N', value: String(input.length) },
      { label: 'Direct DFT coefficients (positive exponent)', value: list(dft.values) },
      { label: 'Inverse DFT of the coefficients (recovers input)', value: list(back.values) },
      { label: 'Input squared length (exact)', value: String(lengthSquared(exact)) },
      { label: 'DFT squared length', value: '≈ ' + fmt(norm2(dft.values)) },
      { label: 'Largest inverse reconstruction error', value: '≈ ' + fmt(maxDifference(input, back.values)) },
      { label: 'Direct DFT complex multiplications', value: String(dft.multiplies) },
      { label: 'Direct DFT complex additions', value: String(dft.adds) },
    ];
    if (isPowerOfTwo(input.length)) {
      const fft = radixTwoFFT(input);
      rows.push(
        { label: 'FFT coefficients', value: list(fft.values) },
        { label: 'Largest DFT versus FFT error', value: '≈ ' + fmt(maxDifference(dft.values, fft.values)) },
        { label: 'FFT complex multiplications', value: String(fft.multiplies) },
        { label: 'FFT complex additions or subtractions', value: String(fft.adds) },
      );
    } else {
      rows.push({ label: 'Radix-two FFT', value: 'Not used: this length is not a power of two. No zero padding.' });
    }
    rows.push(
      { label: 'Scalar normalization multiplications per transform', value: String(dft.normalization) },
      { label: 'Numerical precision', value: 'Rounded to 10 decimal places; tested absolute tolerance 0.00000001 (runtime-dependent).' },
    );
    return rows;
  },
};

const guessValue = runMathLab(mathLab, defaults(mathLab)).find(row => row.label === "DFT squared length")?.value;
const guessChoices = ["≈ 16", "≈ 1", "≈ 4"] as const;
export const guess = makeGuess({
  question: "What is the sum of squared magnitudes of the unitary DFT of (1, −1, 1, −1)?",
  choices: guessChoices,
  answer: guessChoices.findIndex(choice => choice === guessValue),
  why: "With the starting alternating input, the unitary DFT preserves squared length 1 + 1 + 1 + 1.",
});
