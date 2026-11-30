// Exact arithmetic on integer complex coordinates. A vector is a nonempty list in column order.
import { InputError, type MathLab } from './math-lab.ts';

export type ZComplex = readonly [bigint, bigint];
export type ZVector = readonly ZComplex[];

export function parseInteger(text: string, label: string): bigint {
  const s = text.trim();
  if (!/^[+-]?\d{1,9}$/.test(s)) throw new InputError(label + ': enter a signed whole number with at most nine digits.');
  return BigInt(s);
}

export function parseComplex(text: string, label: string): ZComplex {
  const s = text.trim();
  if (/^[+-]?\d{1,9}$/.test(s)) return [BigInt(s), 0n];
  const both = s.match(/^([+-]?\d{1,9})\s*([+-])\s*(\d{0,9})i$/);
  if (both) return [BigInt(both[1]), BigInt(both[2] + (both[3] || '1'))];
  const imag = s.match(/^([+-]?)(\d{0,9})i$/);
  if (imag) return [0n, BigInt(imag[1] + (imag[2] || '1'))];
  throw new InputError(label + ': enter whole-number coordinates such as 3, i or 3-2i (at most nine digits per part).');
}

export function parseVector(text: string, label: string): ZComplex[] {
  const entries = text.split(',');
  if (entries.length > 6) throw new InputError(label + ': enter at most six coordinates separated by commas.');
  return entries.map((s, j) => parseComplex(s, label + ', entry ' + (j + 1)));
}

export const zadd = ([a,b]: ZComplex, [c,d]: ZComplex): ZComplex => [a+c,b+d];
export const zmul = ([a,b]: ZComplex, [c,d]: ZComplex): ZComplex => [a*c-b*d,a*d+b*c];
export const zconj = ([a,b]: ZComplex): ZComplex => [a,-b];
export const zabs2 = ([a,b]: ZComplex): bigint => a*a+b*b;

export function vectorAdd(a: ZVector, b: ZVector): ZComplex[] {
  if (a.length !== b.length) throw new InputError('The two vectors must have the same number of entries.');
  return a.map((x, i) => zadd(x, b[i]));
}
export const vectorScale = (s: ZComplex, v: ZVector): ZComplex[] => v.map(x => zmul(s, x));
export const lengthSquared = (v: ZVector): bigint => v.reduce((sum, x) => sum + zabs2(x), 0n);

export function sqrtExact(n: bigint): string {
  if (n < 0n) throw new InputError('The square root needs a nonnegative value.');
  if (n < 2n) return String(n);
  let x = n, y = (x + 1n) / 2n;
  while (y < x) { x = y; y = (x + n / x) / 2n; }
  return x * x === n ? String(x) : '√' + n;
}

export function ztext([re,im]: ZComplex): string {
  if (im === 0n) return String(re);
  const mag = im < 0n ? -im : im;
  const tail = (mag === 1n ? '' : String(mag)) + 'i';
  return (re === 0n ? (im < 0n ? '-' : '') : String(re) + (im < 0n ? ' - ' : ' + ')) + tail;
}
export const columnText = (v: ZVector): string => '[' + v.map(ztext).join(', ') + ']ᵀ';

export const mathLab: MathLab = {
  controls: [
    { key: 'v', label: 'First vector v', initial: '3, 4', hint: 'One to six entries, separated by commas. Real or complex whole-number entries (3-2i).' },
    { key: 'w', label: 'Second vector w', initial: '1, 2', hint: 'Use the same number of entries as v.' },
    { key: 's', label: 'Scalar s', initial: '2', hint: 'A whole number or a complex whole number (2+i).' },
  ],
  run: ({ v: vText, w: wText, s: sText }) => {
    const v = parseVector(vText, 'First vector'), w = parseVector(wText, 'Second vector'), s = parseComplex(sText, 'Scalar');
    const sum = vectorAdd(v, w), scaled = vectorScale(s, v);
    return [
      { label: 'v (column)', value: columnText(v) },
      { label: 'v + w (column)', value: columnText(sum) },
      { label: 's v (column)', value: columnText(scaled) },
      { label: 'Squared length of v (exact)', value: String(lengthSquared(v)) },
      { label: 'Length of v (exact)', value: sqrtExact(lengthSquared(v)) },
      { label: 'Length of s v (exact)', value: sqrtExact(lengthSquared(scaled)) },
    ];
  },
};
