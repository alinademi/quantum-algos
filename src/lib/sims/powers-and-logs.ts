import { makeGuess } from '../guess.ts';
// Exact integer powers and capacity. The displayed real log is a numerical
// approximation; it is never used to decide the minimum number of bits.
import { defaults, runMathLab, InputError, type MathLab } from './math-lab.ts';

export const MAX_BITS = 256;
export const LOG_TOL = 1e-6;
export const MAX_PATTERNS = 1n << BigInt(MAX_BITS);

function parseCount(s: string, max: bigint, label: string, allowZero: boolean): bigint {
  const text = s.trim();
  if (!/^\d+$/.test(text)) throw new InputError('Enter a whole number for ' + label + '.');
  const digits = text.replace(/^0+(?=\d)/, '');
  if (digits.length > String(max).length) throw new InputError(label + ' must be at most ' + max + '.');
  const value = BigInt(digits);
  if (value > max || (!allowZero && value === 0n))
    throw new InputError(label + ' must be from ' + (allowZero ? '0' : '1') + ' to ' + String(max) + '.');
  return value;
}

export function patternCount(n: number): bigint {
  if (!Number.isInteger(n) || n < 0 || n > MAX_BITS)
    throw new InputError('Number of bits must be a whole number from 0 to 256.');
  return 1n << BigInt(n);
}

export function logBounds(m: bigint): { floor: number; ceil: number; exact: boolean } {
  if (typeof m !== 'bigint' || m < 1n || m > MAX_PATTERNS)
    throw new InputError('Choose a positive whole number of patterns, at most 2^256.');
  let floor = 0, capacity = 1n;
  while (capacity * 2n <= m) {
    capacity *= 2n;
    floor++;
  }
  const exact = capacity === m;
  return { floor, ceil: exact ? floor : floor + 1, exact };
}

const LOG_SCALE = 10n ** 18n;
// For 0 <= t = n/d <= 1/3, ln((1+t)/(1-t)) is twice the sum of
// t^(2j+1)/(2j+1). Sixteen terms leave a tail < 2e-17, and flooring
// each scaled term loses < 16e-18. Thus the absolute error is < 4e-17.
function scaledLnRatio(n: bigint, d: bigint): bigint {
  let p = n, q = d, sum = 0n;
  for (let k = 1n; k <= 31n; k += 2n) {
    sum += 2n * LOG_SCALE * p / (k * q);
    p *= n * n;
    q *= d * d;
  }
  return sum;
}
const SCALED_LN2 = scaledLnRatio(1n, 3n);

/** Six-decimal approximation with absolute error < 1e-6 using only exact integers. */
export function displayedLog(m: bigint): string {
  const { floor, exact } = logBounds(m);
  if (exact) return String(floor);
  const p = patternCount(floor);
  // m/p ∈ [1,2), so t=(m-p)/(m+p) < 1/3. The scaled ln(2) is > 0.66;
  // dividing the two approximations and flooring costs < 1e-16 in total.
  const scaled = BigInt(floor) * LOG_SCALE + LOG_SCALE * scaledLnRatio(m - p, m + p) / SCALED_LN2;
  const places = 1_000_000n, step = LOG_SCALE / places;
  const rounded = (scaled + step / 2n) / step;
  // Final rounding contributes at most 0.5e-6, leaving ample error margin.
  return String(rounded / places) + '.' + String(rounded % places).padStart(6, '0');
}

export const mathLab: MathLab = {
  controls: [
    { key: 'bits', label: 'Number of bits', initial: '3', hint: 'Whole number from 0 to 256.' },
    { key: 'target', label: 'Number of patterns to label', initial: '5', hint: 'Positive whole number, at most 2^256.' },
  ],
  run: ({ bits, target }) => {
    const n = Number(parseCount(bits, BigInt(MAX_BITS), 'Number of bits', true));
    const m = parseCount(target, MAX_PATTERNS, 'Number of patterns', false);
    const { floor, ceil, exact } = logBounds(m);
    return [
      { label: 'Number of possible bit strings (exact)', value: String(patternCount(n)) },
      { label: 'Log base 2 of the target', value: exact ? displayedLog(m) + ' (exact)' : '≈ ' + displayedLog(m) + ' (tolerance 0.000001)' },
      { label: 'Exact log bound', value: exact ? 'log₂(' + m + ') = ' + floor : floor + ' < log₂(' + m + ') < ' + ceil },
      { label: 'Minimum number of bits (exact)', value: String(ceil) },
      { label: 'Available patterns with that many bits (exact)', value: String(patternCount(ceil)) },
    ];
  },
};

const guessValue = runMathLab(mathLab, defaults(mathLab)).find(row => row.label === "Minimum number of bits (exact)")?.value;
const guessChoices = ["2", "5", "3"] as const;
export const guess = makeGuess({
  question: "What is the minimum number of bits needed for 5 distinct labels?",
  choices: guessChoices,
  answer: guessChoices.findIndex(choice => choice === guessValue),
  why: "At target 5, two bits give only four patterns, while three give eight.",
});
