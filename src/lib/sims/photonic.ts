// One photon, two balanced beam splitters, common independent pure loss.
import { makeGuess } from '../guess.ts';
import { InputError, defaults, runMathLab, type MathLab } from './math-lab.ts';

// Port-0 probabilities after H P(phase) H, expressed in quarters.
const phase0 = { '0': 4n, '60': 3n, '90': 2n, '120': 1n, '180': 0n, '270': 2n, '360': 4n } as const;
type Phase = keyof typeof phase0;
const transmissions = ['0', '50', '75', '90', '100'] as const;
type Transmission = typeof transmissions[number];
const sections = ['0', '1', '2', '4', '8'] as const;
type Sections = typeof sections[number];

function gcd(a: bigint, b: bigint): bigint {
  while (b !== 0n) [a, b] = [b, a % b];
  return a;
}
function fraction(a: bigint, b: bigint): string {
  const d = gcd(a, b);
  return b / d === 1n ? String(a / d) : a / d + '/' + b / d;
}

export function photonOutcomes(phase: Phase, transmission: Transmission, count: Sections) {
  if (!Object.hasOwn(phase0, phase)) throw new InputError('Choose a listed phase.');
  if (!transmissions.includes(transmission) || !sections.includes(count)) {
    throw new InputError('Choose a listed transmission and number of sections.');
  }
  const survival = BigInt(transmission) ** BigInt(count);
  const all = 100n ** BigInt(count); // 0 sections gives survival = 1, even at zero transmission per section.
  const port0 = phase0[phase] * survival;
  const port1 = (4n - phase0[phase]) * survival;
  const missing = 4n * (all - survival);
  return { port0, port1, missing, total: 4n * all, survival, all };
}

export const mathLab: MathLab = {
  controls: [
    { key: 'phase', label: 'Relative optical phase', initial: '90', options: Object.keys(phase0).map(value => ({ value, label: value + '°' })) },
    { key: 'transmission', label: 'Survival through one section', initial: '50', options: transmissions.map(value => ({ value, label: value + '%' })) },
    { key: 'count', label: 'Identical loss sections', initial: '2', options: sections.map(value => ({ value, label: value })) },
  ],
  run: ({ phase, transmission, count }) => {
    const r = photonOutcomes(phase as Phase, transmission as Transmission, count as Sections);
    return [
      { label: 'Input', value: 'Exactly one photon in path 0' },
      { label: 'Ideal chance of surviving all sections', value: fraction(r.survival, r.all) },
      { label: 'Ideal chance of arrival at port 0', value: fraction(r.port0, r.total) },
      { label: 'Ideal chance of arrival at port 1', value: fraction(r.port1, r.total) },
      { label: 'Ideal chance of no arrival (photon lost)', value: fraction(r.missing, r.total) },
      { label: 'Port 0 probability among survivors', value: r.survival === 0n ? 'Not defined (no survivors)' : fraction(r.port0, r.port0 + r.port1) },
    ];
  },
};

const choices = ['1/4', '1/8', '1/2', '1'] as const;
export const guess = makeGuess({
  question: 'With the starting 90° phase and two sections each transmitting 50%, what fraction of input photons arrives at port 0?',
  choices,
  answer: choices.findIndex(choice => choice === runMathLab(mathLab, defaults(mathLab)).find(row => row.label === 'Ideal chance of arrival at port 0')?.value),
  why: 'At the starting settings one quarter of photons survive both sections. Half of those survivors exit port 0, so one eighth of the input photons reaches it.',
});
