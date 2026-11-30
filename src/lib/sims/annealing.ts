// A finite two-spin Ising objective, not an annealing dynamics simulation.
import { makeGuess } from '../guess.ts';
import { InputError, defaults, runMathLab, type MathLab } from './math-lab.ts';

const labels = ['00', '01', '10', '11'];
function coefficient(text: string, label: string): number {
  const s = text.trim();
  if (!/^[+-]?\d{1,20}$/.test(s) || Math.abs(Number(s)) > 9) {
    throw new InputError(label + ': enter a whole number from −9 to 9.');
  }
  return Number(s);
}

export function isingEnergies(h0: number, h1: number, J: number): number[] {
  return labels.map(label => {
    const s0 = label[0] === '0' ? 1 : -1;
    const s1 = label[1] === '0' ? 1 : -1;
    return h0 * s0 + h1 * s1 + J * s0 * s1 + 0;
  });
}

export const mathLab: MathLab = {
  controls: [
    { key: 'h0', label: 'Field h₀', initial: '0', hint: 'Whole number from −9 to 9.' },
    { key: 'h1', label: 'Field h₁', initial: '0', hint: 'Whole number from −9 to 9.' },
    { key: 'J', label: 'Coupling J', initial: '2', hint: 'Whole number from −9 to 9.' },
  ],
  run: ({ h0, h1, J }) => {
    const energies = isingEnergies(coefficient(h0, 'Field h₀'), coefficient(h1, 'Field h₁'), coefficient(J, 'Coupling J'));
    const minimum = Math.min(...energies);
    return [
      ...labels.map((label, i) => ({ label: 'Energy of ' + label, value: String(energies[i]) })),
      { label: 'Minimum energy', value: String(minimum) },
      { label: 'Lowest-energy strings', value: labels.filter((_, i) => energies[i] === minimum).join(', ') },
    ];
  },
};

const guessChoices = ['00, 11', '01, 10', '00, 01, 10, 11'] as const;
const guessValue = runMathLab(mathLab, defaults(mathLab)).find(row => row.label === 'Lowest-energy strings')?.value;
export const guess = makeGuess({
  question: 'With both fields zero and coupling J = 2, which bit strings have the lowest energy?',
  choices: guessChoices,
  answer: guessChoices.findIndex(choice => choice === guessValue),
  why: 'In the starting setting h₀ = h₁ = 0, J = 2, opposite spins give energy −2; matching spins give +2.',
});
