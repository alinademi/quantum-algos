// Cost of throwing shots away. Toy model of an error-DETECTING scheme: a run has G physical two-qubit gates, each fails
// independently with chance p, and every fault is detected (assumption: this gives the lowest kept fraction, the worst case for it, and the best accuracy for kept runs). A run is kept
// only when no fault happened, so the kept fraction is (1 - p)^G and the shots needed per kept shot are (1 - p)^(-G).
// Real distance-2 codes detect single-qubit data Pauli errors with ideal checks, not every circuit fault.
// Correcting codes can keep runs with correctable errors but may reject other runs. G = 1132 and 2132 are the numbers of physical two-qubit gates in the two
// portfolio-optimization QAOA circuits of Perlin et al. 2026 (arXiv 2603.04584); this lab does not use their error rates.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

export const gateOptions = ['100', '500', '1132', '2132', '10000'] as const;
export const errorOptions = ['0.0005', '0.001', '0.002', '0.005'] as const;

export function discards(gates: string, error: string) {
  if (!gateOptions.some(x => x === gates) || !errorOptions.some(x => x === error)) throw new InputError('Choose a listed number of gates and error.');
  const G = Number(gates), p = Number(error);
  const kept = (1 - p) ** G;
  return { G, p, expectedFaults: G * p, kept, shotsPerKept: 1 / kept, maxGates10: Math.floor(Math.log(10) / -Math.log(1 - p)) };
}

const g4 = (x: number) => (x >= 1e6 ? x.toExponential(2).replace('e+', ' × 10^') : x < 1e-3 && x > 0 ? x.toExponential(2).replace('e-', ' × 10^−') : Number(x.toPrecision(4)).toString());
export const mathLab: MathLab = {
  controls: [
    { key: 'gates', label: 'Physical two-qubit gates G in the run', initial: '2132', options: gateOptions.map(x => ({ value: x, label: x })) },
    { key: 'error', label: 'Chance p that one gate fails', initial: '0.001', options: errorOptions.map(x => ({ value: x, label: x })) },
  ],
  run: ({ gates, error }) => {
    const r = discards(gates, error);
    return [
      { label: 'Model', value: 'Independent faults. Every fault is detected, and a run with a detected fault is thrown away.' },
      { label: 'Expected faults in one run, G × p', value: g4(r.expectedFaults) },
      { label: 'Fraction of runs kept, (1 − p)^G', value: g4(r.kept) },
      { label: 'Runs needed for each kept run, (1 − p)^(−G)', value: g4(r.shotsPerKept) },
      { label: 'Most gates for which at least 1 run in 10 is kept', value: String(r.maxGates10) },
      { label: 'Precision', value: 'Closed form for the stated model, four significant digits. No shots are drawn.' },
    ];
  },
};

const choices = ['About 99.9%', 'About 88%', 'About 12%', 'Under 0.1%'] as const;
const nominal = [0.999, 0.88, 0.12, 0.0005];
const target = discards('2132', '0.001').kept;
const nearest = nominal.reduce((b, v, i) => (Math.abs(Math.log(v) - Math.log(target)) < Math.abs(Math.log(nominal[b]) - Math.log(target)) ? i : b), 0);
export const guess = makeGuess({
  question: 'A run has 2132 physical two-qubit gates. Each fails with chance 0.001, and the code detects every fault. If you keep only runs with no detected fault, what fraction of runs do you keep?',
  choices, answer: nearest,
  why: 'Set 2132 gates and p = 0.001. The expected number of faults per run is about 2.1, so only about e^(−2.1), roughly 12%, of runs have none. Detecting faults does not remove them, it throws away the runs that had them.',
});

export { defaults, runMathLab } from './math-lab.ts';
