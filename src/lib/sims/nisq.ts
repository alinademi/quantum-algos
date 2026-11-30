// Illustrative independent stochastic faults, not a device error model.
import { makeGuess } from '../guess.ts';
import { defaults, InputError, type MathLab } from './math-lab.ts';

const widths = [10, 50, 100, 1000];
const depths = [1, 5, 10, 50];
const rates = ['0', '0.001', '0.01', '0.1', '1'];

export function faultOdds(width: number, depth: number, p: number) {
  const gates = width * depth;
  // log1p and expm1 avoid cancellation for small p.
  const logNoFault = gates * Math.log1p(-p);
  return { gates, noFault: Math.exp(logNoFault), anyFault: -Math.expm1(logNoFault) };
}

function probabilityText(p: number, endpointCertain: boolean): string {
  if (endpointCertain) return p === 1 ? '1' : '0';
  if (p === 0) return 'Below numerical precision';
  if (p === 1) return '≈ 1';
  return '≈ ' + Number(p.toPrecision(10));
}

export const mathLab: MathLab = {
  controls: [
    { key: 'width', label: 'Physical qubits (one gate each layer)', initial: '100', options: widths.map(n => ({ value: String(n), label: String(n) })) },
    { key: 'depth', label: 'Layers', initial: '10', options: depths.map(n => ({ value: String(n), label: String(n) })) },
    { key: 'rate', label: 'Ideal fault chance per gate', initial: '0.001', options: rates.map(p => ({ value: p, label: Number(p) * 100 + '%' })) },
  ],
  run: ({width, depth, rate}) => {
    if (!widths.some(n => String(n) === width) || !depths.some(n => String(n) === depth) || !rates.includes(rate))
      throw new InputError('Choose the listed qubit count, layer count and fault chance.');
    const p = Number(rate);
    const r = faultOdds(Number(width), Number(depth), p);
    return [
      { label: 'Model starts with', value: 'Fault-free preparation; one gate on every qubit in each layer.' },
      { label: 'Number of gate fault opportunities', value: String(r.gates) },
      { label: 'Chance of zero gate faults', value: probabilityText(r.noFault, p === 0 || p === 1) },
      { label: 'Chance of one or more gate faults', value: probabilityText(r.anyFault, p === 0 || p === 1) },
      { label: 'Precision', value: 'Ideal probabilities rounded to 10 significant digits; values too small to represent are flagged.' },
      { label: 'Model limit', value: 'Independent chance per gate, no state evolution, idle errors, preparation errors or measurement errors. Zero faults is not the probability of a correct answer.' },
    ];
  },
};

const initial = faultOdds(Number(defaults(mathLab).width), Number(defaults(mathLab).depth), Number(defaults(mathLab).rate));
export const guess = makeGuess({
  question: 'With 100 qubits, 10 layers and a 0.1% fault chance per gate in this model, how often does a run have zero faults?',
  choices: ['Less than half the runs', 'Exactly half the runs', 'More than half the runs'],
  answer: initial.noFault < 0.5 ? 0 : initial.noFault === 0.5 ? 1 : 2,
  why: 'At the starting settings there are 1,000 independent chances for a fault; the chance of none is (0.999)¹⁰⁰⁰, about 0.368.',
});
