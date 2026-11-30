import { makeGuess } from '../guess.ts';
// Exact simple continued fractions of rational numbers and nearest bounded fractions.
import { defaults, runMathLab, InputError, type MathLab } from './math-lab.ts';
import { absInteger, mod, parseInteger } from './modular-arithmetic.ts';
import { fraction, type Fraction } from './matrices.ts';

export const MAX_DENOMINATOR = 10_000n;

export function floorDiv(a: bigint, b: bigint): bigint {
  if (b <= 0n) throw new InputError('The divisor must be positive.');
  return (a - mod(a, b)) / b;
}

/** The canonical finite expansion, using floor even for negative inputs. */
export function continuedFraction(num: bigint, den: bigint): bigint[] {
  if (den <= 0n) throw new InputError('The denominator must be positive.');
  const coefficients: bigint[] = [];
  while (den !== 0n) {
    const a = floorDiv(num, den);
    const r = num - a * den;
    coefficients.push(a);
    [num, den] = [den, r];
  }
  return coefficients;
}

export function convergents(coefficients: readonly bigint[]): Fraction[] {
  if (!coefficients.length || coefficients.slice(1).some(a => a <= 0n))
    throw new InputError('Give a first integer and then only positive integers.');
  let pn2 = 0n, pn1 = 1n, qn2 = 1n, qn1 = 0n;
  return coefficients.map(a => {
    const p = a * pn1 + pn2, q = a * qn1 + qn2;
    [pn2, pn1, qn2, qn1] = [pn1, p, qn1, q];
    return { numerator: p, denominator: q };
  });
}

/** Enumeration for a small teaching problem, not the efficient Shor procedure.
 * For each denominator q the closest numerator is floor(q*x) or ceil(q*x).
 * Compare absolute errors by cross-products and resolve ties deterministically.
 */
export function closestFraction(num: bigint, den: bigint, limit: bigint): Fraction {
  if (den <= 0n) throw new InputError('The denominator must be positive.');
  if (limit < 1n || limit > MAX_DENOMINATOR)
    throw new InputError('The largest allowed denominator must be from 1 to 10000.');
  let best = fraction(floorDiv(num, den), 1n);
  const error = (f: Fraction) => absInteger(num * f.denominator - f.numerator * den);
  for (let q = 1n; q <= limit; q++) {
    const lower = floorDiv(num * q, den);
    for (const p of [lower, lower + 1n]) {
      const f = fraction(p, q);
      const left = error(f) * best.denominator, right = error(best) * f.denominator;
      if (left < right || (left === right &&
          (f.denominator < best.denominator || (f.denominator === best.denominator && f.numerator < best.numerator)))) best = f;
    }
  }
  return best;
}
const text = ({ numerator, denominator }: Fraction) => numerator + '/' + denominator;

export const mathLab: MathLab = {
  controls: [
    { key: 'num', label: 'Numerator of x', initial: '171', hint: 'Signed integer, up to 40 digits.' },
    { key: 'den', label: 'Denominator of x', initial: '1024', hint: 'Positive integer, up to 40 digits.' },
    { key: 'limit', label: 'Largest allowed denominator', initial: '21', hint: 'Whole number from 1 to 10000.' },
  ],
  run: values => {
    const num = parseInteger(values.num, 'Numerator'), den = parseInteger(values.den, 'Denominator');
    const limit = parseInteger(values.limit, 'Largest denominator');
    const a = continuedFraction(num, den), c = convergents(a), best = closestFraction(num, den, limit);
    const err = fraction(absInteger(num * best.denominator - best.numerator * den), den * best.denominator);
    return [
      { label: 'Exact input in lowest terms', value: text(fraction(num, den)) },
      { label: 'Canonical continued fraction', value: '[' + a[0] + (a.length > 1 ? '; ' + a.slice(1).join(', ') : '') + ']' },
      { label: 'Convergents in order', value: c.map(text).join(' → ') },
      { label: 'Closest fraction with denominator ≤ ' + limit, value: text(best) },
      { label: 'Exact absolute error', value: err.numerator===0n?'0':text(err) },
      { label: 'Is the nearest fraction a convergent?', value: c.some(f => f.numerator === best.numerator && f.denominator === best.denominator) ? 'Yes' : 'No' },
    ];
  },
};

const guessValue = runMathLab(mathLab, defaults(mathLab)).find(row => row.label === "Closest fraction with denominator ≤ 21")?.value;
const guessChoices = ["1/6", "1/5", "3/17"] as const;
export const guess = makeGuess({
  question: "Which fraction is closest to 171/1024 among fractions with denominator at most 21?",
  choices: guessChoices,
  answer: guessChoices.findIndex(choice => choice === guessValue),
  why: "With the starting limit 21, 1/6 differs by only 1/3072; any other reduced fraction is at least 1/126 away from 1/6, so is farther from the target.",
});
