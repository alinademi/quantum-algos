// Ideal one-mark black-box search on equally sized, disjoint partitions.
import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, InputError, type MathLab } from './math-lab.ts';

export function partitionSearch(bits: number, workers: number, selectedRounds: number | 'peak') {
  if (!Number.isInteger(bits) || bits < 4 || bits > 16)
    throw new InputError('Key width: enter an integer from 4 to 16.');
  if (![1, 2, 4, 8, 16].includes(workers))
    throw new InputError('Workers: choose 1, 2, 4, 8 or 16.');
  if (selectedRounds !== 'peak' &&
      (!Number.isInteger(selectedRounds) || selectedRounds < 0 || selectedRounds > 512))
    throw new InputError('Rounds: choose a whole number from 0 to 512, or the first peak.');
  const candidates = 2 ** bits, perWorker = candidates / workers;
  const theta = Math.asin(1 / Math.sqrt(perWorker));
  // Round to the nearest nonnegative integer to the first maximum.
  const rounds = selectedRounds === 'peak' ? Math.floor(Math.PI / (4 * theta)) : selectedRounds;
  const probability = Math.sin((2 * rounds + 1) * theta) ** 2;
  return {
    candidates, perWorker, rounds, probability,
    totalQueries: workers * rounds,
    expectedClassicalSerial: (candidates + 1) / 2,
    expectedClassicalParallel: (perWorker + 1) / 2,
  };
}

const option = (value: string) => ({value, label: value});
export const mathLab: MathLab = {
  controls: [
    { key: 'bits', label: 'Toy key width (bits)', initial: '8', options: ['4','6','8','10','12','16'].map(option) },
    { key: 'workers', label: 'Parallel workers', initial: '4', options: ['1','2','4','8','16'].map(option) },
    { key: 'rounds', label: 'Grover rounds per worker', initial: 'peak',
      options: [{value:'peak', label:'First peak'}, ...['0','1','2','3','4','8'].map(option)] },
  ],
  run: ({bits, workers, rounds}) => {
    const n = Number(workers);
    const result = partitionSearch(Number(bits), n, rounds === 'peak' ? 'peak' : Number(rounds));
    return [
      { label: 'Candidates in all blocks', value: String(result.candidates) },
      { label: 'Start in a uniform superposition in each block (candidates per block)', value: String(result.perWorker) },
      { label: 'Phase queries per worker (Grover rounds)', value: String(result.rounds) },
      { label: 'Total phase queries across workers', value: String(result.totalQueries) },
      { label: 'Chance of finding the unique matching key, after verification (ideal)', value: '≈ ' + (100 * result.probability).toFixed(6) + ' %' },
      { label: 'Candidate checks after Grover (one per worker)', value: String(n) },
      { label: 'Expected classical checks, one worker (until success)', value: String(result.expectedClassicalSerial) },
      { label: 'Expected classical parallel rounds (until success)', value: String(result.expectedClassicalParallel) },
      { label: 'Classical parallel rounds, worst case', value: String(result.perWorker) },
      { label: 'Precision', value: 'Ideal probabilities rounded to 6 decimal places in percent; absolute tolerance 0.000001 percentage points.' },
    ];
  },
};

const guessValue = runMathLab(mathLab, defaults(mathLab)).find(row => row.label === 'Phase queries per worker (Grover rounds)')?.value;
const choices = ['3', '6', '12'] as const;
export const guess = makeGuess({
  question: 'Split 256 keys over four workers. How many Grover rounds per worker reach the first peak?',
  choices,
  answer: choices.findIndex(choice => choice === guessValue),
  why: 'At 8 bits and 4 workers the block size is 64. First-peak rounds fall from 12 for one worker to 6 for four, not to 3.',
});
