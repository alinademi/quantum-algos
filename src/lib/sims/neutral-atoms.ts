// Ideal conditional excitation of a two-level target atom. The other atom is fixed.
import { makeGuess } from '../guess.ts';
import { InputError, defaults, runMathLab, type MathLab } from './math-lab.ts';

const distances = ['1/4', '1/2', '1', '2', '4'] as const;
type Distance = typeof distances[number];
type ControlState = 'ground' | 'rydberg';

export function blockade(distance: Distance, control: ControlState) {
  if (!distances.includes(distance)) throw new InputError('Choose a listed separation.');
  if (control !== 'ground' && control !== 'rydberg') throw new InputError('Choose a listed first-atom state.');
  const [a, b = 1] = distance.split('/').map(Number);
  // r/rb = a/b, |shift|/Ω = (b/a)^6 if the first atom is in the Rydberg state.
  const shiftNumerator = control === 'rydberg' ? b ** 6 : 0;
  const shiftDenominator = control === 'rydberg' ? a ** 6 : 1;
  const numerator = shiftDenominator ** 2;
  const denominator = numerator + shiftNumerator ** 2;
  return { shiftNumerator, shiftDenominator, numerator, denominator };
}

const fraction = (a: number, b: number) => b === 1 ? String(a) : a + '/' + b;
export const mathLab: MathLab = {
  controls: [
    { key: 'first', label: 'First atom (fixed)', initial: 'rydberg', options: [
      { value: 'ground', label: 'Ground state' }, { value: 'rydberg', label: 'Rydberg state' },
    ] },
    { key: 'distance', label: 'Separation r/rb', initial: '1/2', options: distances.map(value => ({ value, label: value + ' × reference distance' })) },
  ],
  run: ({ first, distance }) => {
    const r = blockade(distance as Distance, first as ControlState);
    return [
      { label: 'Starting target atom', value: 'Ground state' },
      { label: 'Shift magnitude / drive strength', value: fraction(r.shiftNumerator, r.shiftDenominator) },
      { label: 'Maximum ideal target excitation probability', value: fraction(r.numerator, r.denominator) },
      { label: 'Ideal ground-state probability at that maximum', value: fraction(r.denominator - r.numerator, r.denominator) },
      { label: 'Model', value: 'Exact fractions, single detuned target transition; not a gate error rate.' },
    ];
  },
};
const choices = ['1/2', '1/4097', '1/65', '1'] as const;
export const guess = makeGuess({
  question: 'The first atom is in a Rydberg state and separation is half the reference distance. What is the maximum ideal chance of exciting the target?',
  choices,
  answer: choices.findIndex(choice => choice === runMathLab(mathLab, defaults(mathLab)).find(row => row.label === 'Maximum ideal target excitation probability')?.value),
  why: 'At the starting half-distance setting the shift is 64 times the drive strength. Even at the best time the target excitation probability is 1/(1 + 64²), so the transition is strongly blocked.',
});
