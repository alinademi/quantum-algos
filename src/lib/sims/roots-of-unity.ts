// Roots on the unit circle and the geometric-sum identity.
import { InputError, type MathLab } from './math-lab.ts';
import { c, add, expi } from '../quantum.ts';

export function rootStudy(n: number, m: number) {
  if (!Number.isInteger(n) || n < 1 || n > 32)
    throw new InputError('N must be a whole number from 1 to 32.');
  if (!Number.isInteger(m) || Math.abs(m) > 1000000)
    throw new InputError('m must be a signed whole number between −1000000 and 1000000.');
  const mod = (k: number) => ((k % n) + n) % n;
  const roots = Array.from({ length: n }, (_, k) => expi(2 * Math.PI * k / n));
  // Reduce the exponent as an exact integer before evaluating the angle.
  const powers = roots.map((_, k) => roots[mod(k * m)]);
  const sum = powers.reduce(add, c(0));
  const exactSum = m % n === 0 ? n : 0;
  return { roots, powers, sum, exactSum };
}

const fmt = (x: number) => Number(x.toFixed(10)).toString();
const ztext = (z: { re: number; im: number }) => fmt(z.re) + (z.im < 0 && fmt(z.im) !== '0' ? ' − ' : ' + ') + fmt(Math.abs(z.im)) + 'i';
const integer = (s: string, name: string) => {
  if (!/^[+-]?\d{1,7}$/.test(s.trim())) throw new InputError(name + ' must be a signed whole number with at most seven digits.');
  return Number(s);
};

export const mathLab: MathLab = {
  controls: [
    { key: 'n', label: 'Number of roots N', initial: '4', hint: 'A whole number from 1 to 32.' },
    { key: 'm', label: 'Power m', initial: '1', hint: 'A signed whole number between −1000000 and 1000000.' },
  ],
  run: values => {
    const n = integer(values.n, 'N'), m = integer(values.m, 'm');
    const result = rootStudy(n, m);
    return [
      { label: 'Roots in order of k', value: '≈ [' + result.roots.map(ztext).join(', ') + ']' },
      { label: 'These roots raised to power m', value: '≈ [' + result.powers.map(ztext).join(', ') + ']' },
      { label: 'Numerical sum of powers', value: '≈ ' + ztext(result.sum) },
      { label: 'Does N divide m?', value: m % n === 0 ? 'Yes' : 'No' },
      { label: 'Exact sum from the theorem', value: String(result.exactSum) },
      { label: 'Numerical precision', value: 'Rounded to 10 decimal places; absolute tolerance 0.000000001.' },
    ];
  },
};
