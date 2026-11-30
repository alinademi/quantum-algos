// One-mark black-box search with matched success requirements and illustrative costs.
import { makeGuess } from '../guess.ts';
import { defaults, InputError, type MathLab } from './math-lab.ts';

const sizes = [16, 64, 256, 1024];
const roundCosts = [1, 2, 5, 10, 20, 100];
export function compareSearch(size: number, quantumRoundCost: number) {
  const target = 2 / 3;
  const theta = Math.asin(1 / Math.sqrt(size));
  const quantumSuccessAt = (rounds: number) => Math.sin((2 * rounds + 1) * theta) ** 2;
  const classicalChecks = Math.ceil(2 * size / 3);
  let quantumRounds = 0;
  // Listed sizes reach the target during the first Grover peak.
  while (quantumRounds <= size && quantumSuccessAt(quantumRounds) < target) quantumRounds++;
  if (quantumRounds > size) throw new Error('Selected search did not reach the target.');
  return {
    classicalChecks, classicalSuccess: classicalChecks / size,
    quantumRounds, quantumSuccess: quantumSuccessAt(quantumRounds),
    quantumVerificationChecks: 1,
    classicalCost: classicalChecks,
    quantumCost: quantumRoundCost * quantumRounds + 1,
  };
}

const outcome = (r: ReturnType<typeof compareSearch>) =>
  r.classicalCost < r.quantumCost ? 'Classical costs less' :
  r.quantumCost < r.classicalCost ? 'Quantum costs less' : 'Same cost';

export const mathLab: MathLab = {
  controls: [
    { key: 'size', label: 'Candidate keys (exactly one match)', initial: '64', options: sizes.map(n => ({ value: String(n), label: String(n) })) },
    { key: 'cost', label: 'Illustrative cost units per complete Grover round', initial: '20', options: roundCosts.map(n => ({ value: String(n), label: String(n) })) },
  ],
  run: ({size, cost}) => {
    if (!sizes.some(n => String(n) === size) || !roundCosts.some(n => String(n) === cost))
      throw new InputError('Choose a listed search size and Grover round cost.');
    const r = compareSearch(Number(size), Number(cost));
    return [
      { label: 'Start and task', value: 'One uniformly hidden marked key; uniform quantum starting state. At least 2/3 chance to report a verified key.' },
      { label: 'Classical check budget (no replacement)', value: String(r.classicalChecks) },
      { label: 'Classical verified success', value: r.classicalChecks + '/' + size },
      { label: 'Quantum phase-oracle queries (one per Grover round)', value: String(r.quantumRounds) },
      { label: 'Quantum verification check (after readout)', value: String(r.quantumVerificationChecks) },
      { label: 'Ideal quantum verified success', value: '≈ ' + Number(r.quantumSuccess.toPrecision(10)) },
      { label: 'Probability precision', value: 'Ideal quantum success rounded to 10 significant digits; absolute test tolerance 10⁻⁹.' },
      { label: 'Classical maximum modeled cost units', value: String(r.classicalCost) },
      { label: 'Quantum modeled cost units (one attempt)', value: String(r.quantumCost) },
      { label: 'Lower modeled cost at target success', value: outcome(r) },
      { label: 'Model limit', value: 'One classical test costs 1 unit. Each quantum round costs your selection; verification costs 1. Preparation and readout costs omitted. Not hardware time.' },
    ];
  },
};

const initial = compareSearch(Number(defaults(mathLab).size), Number(defaults(mathLab).cost));
const choices = ['Classical costs less', 'Quantum costs less', 'Same cost'] as const;
export const guess = makeGuess({
  question: 'At 64 candidates and 20 cost units per Grover round, which method has the lower modeled cost for the same minimum success target?',
  choices,
  answer: choices.findIndex(c => c === outcome(initial)),
  why: 'At the starting settings Grover uses fewer checks, but four rounds at 20 units plus verification cost 81 units; 43 classical checks cost only 43.',
});
