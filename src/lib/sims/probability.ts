import { makeGuess } from '../guess.ts';
// A finite distribution of pairs of bits, using exact integer ticket weights.
// Every displayed probability and moment is a rational number.
import { defaults, runMathLab, InputError, type MathLab } from './math-lab.ts';

import { integerSqrt } from './vectors.ts';

export type Rational = { num: bigint; den: bigint };
export type Weights = readonly [bigint, bigint, bigint, bigint];
export const MAX_WEIGHT = 1_000_000n;
function fraction(num: bigint, den: bigint): Rational {
  let a = num < 0n ? -num : num, b = den;
  while (b !== 0n) [a, b] = [b, a % b];
  return { num: num / a, den: den / a };
}

function parseWeight(value: string, label: string): bigint {
  if (!/^\d{1,7}$/.test(value) || BigInt(value) > MAX_WEIGHT)
    throw new InputError('Enter a whole number from 0 to 1000000 for ' + label + '.');
  return BigInt(value);
}

export function pairDistribution(weights: Weights) {
  if (weights.length !== 4 || weights.some(w => typeof w !== 'bigint' || w < 0n || w > MAX_WEIGHT))
    throw new InputError('Use four whole ticket counts from 0 to 1000000.');
  const [w00, w01, w10, w11] = weights;
  const total = w00 + w01 + w10 + w11;
  if (total === 0n) throw new InputError('Add at least one ticket so there is something to draw.');
  const a = w10 + w11, b = w01 + w11;
  const firstMoment = w01 + w10 + 2n * w11;
  const secondMoment = w01 + w10 + 4n * w11;
  return {
    total,
    outcomes: weights.map(w => fraction(w, total)),
    a: fraction(a, total),
    b: fraction(b, total),
    both: fraction(w11, total),
    aGivenB: b === 0n ? null : fraction(w11, b),
    independent: w11 * total === a * b,
    mean: fraction(firstMoment, total),
    variance: fraction(secondMoment * total - firstMoment * firstMoment, total * total),
  };
}

export function formatFraction(f: Rational): string {
  return f.den === 1n ? String(f.num) : f.num + '/' + f.den;
}

export const mathLab: MathLab = {
  controls: [
    { key: 'w00', label: 'Tickets marked 00', initial: '1', hint: 'Whole count from 0 to 1000000.' },
    { key: 'w01', label: 'Tickets marked 01', initial: '1' },
    { key: 'w10', label: 'Tickets marked 10', initial: '1' },
    { key: 'w11', label: 'Tickets marked 11', initial: '1' },
  ],
  run: values => {
    const weights: Weights = [parseWeight(values.w00, '00'), parseWeight(values.w01, '01'), parseWeight(values.w10, '10'), parseWeight(values.w11, '11')];
    const r = pairDistribution(weights);
    const variance = formatFraction(r.variance);
    const num = integerSqrt(r.variance.num), den = integerSqrt(r.variance.den);
    const std = num*num === r.variance.num && den*den === r.variance.den
      ? formatFraction({num, den}) : '√(' + variance + ')';
    return [
      { label: 'Tickets in bag', value: String(r.total) },
      ...r.outcomes.map((f, i) => ({ label: 'Chance of ' + i.toString(2).padStart(2, '0'), value: formatFraction(f) })),
      { label: 'Chance of first bit 1 (A)', value: formatFraction(r.a) },
      { label: 'Chance of second bit 1 (B)', value: formatFraction(r.b) },
      { label: 'Chance of both A and B', value: formatFraction(r.both) },
      { label: 'Chance of A given B', value: r.aGivenB ? formatFraction(r.aGivenB) : 'Undefined: B has zero chance.' },
      { label: 'Are A and B independent?', value: r.independent ? 'Yes' : 'No' },
      { label: 'Average number of ones', value: formatFraction(r.mean) },
      { label: 'Variance of number of ones', value: variance },
      { label: 'Standard deviation (exact)', value: std },
    ];
  },
};

const guessValue = runMathLab(mathLab, defaults(mathLab)).find(row => row.label === "Chance of both A and B")?.value;
const guessChoices = ["3/4", "1/4", "1/2"] as const;
export const guess = makeGuess({
  question: "With one ticket for each of 00, 01, 10 and 11, what is the chance that both bits are 1?",
  choices: guessChoices,
  answer: guessChoices.findIndex(choice => choice === guessValue),
  why: "At all four weights equal to 1, only one of the four tickets has both bits set.",
});
