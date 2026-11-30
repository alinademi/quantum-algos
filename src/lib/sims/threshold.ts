import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, InputError, type MathLab } from './math-lab.ts';
import { fraction, type Fraction } from './matrices.ts';

export const distances = [1, 3, 5, 7, 9] as const;
const rates = ['0', '10', '25', '50', '75', '90', '100'];
/** Ideal independent bit flips and fixed majority recovery. Not a surface-code model. */
export function majorityFailure(d: number, percent: number): Fraction {
  if (!distances.some(n => n === d) || !Number.isInteger(percent) || percent < 0 || percent > 100)
    throw new InputError('Use an odd listed length and a whole percent from 0 to 100.');
  let sum = 0n, choose = 1n;
  const p = BigInt(percent), q = 100n - p;
  for (let k = 0; k <= d; k++) {
    if (k > d / 2) sum += choose * p ** BigInt(k) * q ** BigInt(d - k);
    choose = choose * BigInt(d - k) / BigInt(k + 1);
  }
  return fraction(sum, 100n ** BigInt(d));
}
const asNumber = (f: Fraction) => Number(f.numerator) / Number(f.denominator);
const exactText = (f: Fraction) => f.denominator === 1n ? String(f.numerator) : f.numerator + '/' + f.denominator;

export const mathLab: MathLab = {
  controls: [
    { key: 'p', label: 'Chance of a bit flip per physical bit', initial: '10', options: rates.map(value => ({value, label: value + '%'})) },
  ],
  run: ({p}) => {
    if (!rates.includes(p)) throw new InputError('Choose a listed bit-flip chance.');
    const results = distances.map(d => majorityFailure(d, Number(p)));
    const direction = Number(p) === 0 || Number(p) === 50 || Number(p) === 100 ? 'Unchanged'
      : asNumber(results[4]) < asNumber(results[0]) ? 'Falls' : 'Rises';
    return [
      { label: 'Start', value: 'Logical 0, ideal majority recovery' },
      ...results.map((f, i) => ({label: 'Logical flip chance, length ' + distances[i], value: exactText(f) + ' (≈ ' + (100*asNumber(f)).toFixed(6) + '%)'})),
      { label: 'Error as length grows', value: direction },
      { label: 'Precision', value: 'Exact fractions; percentages rounded to six decimal places.' },
    ];
  },
};
const choices = ['Falls','Rises','Unchanged'] as const;
const answer = runMathLab(mathLab, defaults(mathLab)).find(r => r.label === 'Error as length grows')?.value;
export const guess = makeGuess({
  question: 'At a 10% independent flip chance, what happens to the majority decoder’s logical error as the code length grows?',
  choices, answer: choices.findIndex(x => x === answer),
  why: 'At 10%, a majority of flips is less likely in longer odd blocks. At 75% the same fixed decoder does worse.',
});
