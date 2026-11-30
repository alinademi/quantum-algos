import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, InputError, type MathLab } from './math-lab.ts';

const sources = [
  { value: 'dyadic', label: 'A: 1/2, B: 1/4, C: 1/8, D: 1/8', weights: [4, 2, 1, 1] },
  { value: 'fair', label: 'A and B equally likely', weights: [1, 1, 0, 0] },
  { value: 'uniform', label: 'Four equally likely letters', weights: [1, 1, 1, 1] },
  { value: 'biased', label: 'A: 3/4, B: 1/4', weights: [3, 1, 0, 0] },
  { value: 'thirds', label: 'A: 2/3, B: 1/3', weights: [2, 1, 0, 0] },
  { value: 'skewed', label: 'A: 5/8, B, C and D: 1/8 each', weights: [5, 1, 1, 1] },
  { value: 'certain', label: 'Always A', weights: [1, 0, 0, 0] },
] as const;
const blocks = ['1', '2', '3', '4'];
type Message = { text: string; weight: number };

function fraction(num: number, den: number): string {
  let a = num, b = den;
  while (b) [a, b] = [b, a % b];
  return den / a === 1 ? String(num / a) : num / a + '/' + den / a;
}

// Length is ceil(log2(total/weight)); integer comparisons keep dyadic boundaries exact.
function shannonLength(weight: number, total: number): number {
  let length = 0;
  while (weight * 2 ** length < total) length++;
  return length;
}

// Shannon's cumulative-probability code, taking the first l binary digits of
// each cumulative probability. All ticket counts and intermediate integers
// fit in the exact integer range for the bounded examples here.
function prefixCode(messages: Message[], total: number) {
  let cumulative = 0;
  return [...messages].sort((a, b) => b.weight - a.weight || a.text.localeCompare(b.text)).map(m => {
    const length = shannonLength(m.weight, total);
    const code = length === 0 ? '' : Math.floor(cumulative * 2 ** length / total).toString(2).padStart(length, '0');
    cumulative += m.weight;
    return { ...m, length, code };
  });
}

export function entropyExample(source: string, blockSize: string) {
  const preset = sources.find(s => s.value === source);
  if (!preset) throw new InputError('Choose a listed source distribution.');
  if (!blocks.includes(blockSize)) throw new InputError('Choose a block size from 1 to 4.');
  const block = Number(blockSize);
  const weights: readonly number[] = preset.weights;
  const total = weights.reduce((sum, w) => sum + w, 0);
  const symbols = weights.flatMap((weight, i) => weight ? [{text: 'ABCD'[i], weight}] : []);
  const code = prefixCode(symbols, total);
  const entropy = code.reduce((sum, s) => sum + (s.weight / total) * Math.log2(total / s.weight), 0);

  // Each block is a string of independent letters from the same source.
  let messages: Message[] = [{ text: '', weight: 1 }];
  for (let i = 0; i < block; i++)
    messages = messages.flatMap(m => symbols.map(s => ({ text: m.text + s.text, weight: m.weight * s.weight })));
  const blockTotal = total ** block;
  const blockCode = prefixCode(messages, blockTotal);
  const oneLength = code.reduce((sum, s) => sum + s.weight * s.length, 0);
  const blockLength = blockCode.reduce((sum, s) => sum + s.weight * s.length, 0);
  return { weights, total, code, entropy, block, blockTotal, blockCode, oneLength, blockLength, fixedLength: shannonLength(1, symbols.length) };
}

const bitValue = (v: number) => '≈ ' + v.toFixed(6) + ' bits';

export const mathLab: MathLab = {
  controls: [
    { key: 'source', label: 'Source probabilities', initial: 'dyadic', options: sources.map(({value, label}) => ({value, label})) },
    { key: 'block', label: 'Independent letters per block', initial: '1', options: blocks.map(value => ({value, label: value})) },
  ],
  run: ({ source, block }) => {
    const r = entropyExample(source, block);
    return [
      ...r.weights.map((weight, i) => {
        const letter = 'ABCD'[i];
        const word = r.code.find(s => s.text === letter);
        return { label: letter + ': chance, surprise, Shannon code',
          value: word ? fraction(weight, r.total) + '; ' + bitValue(Math.log2(r.total / weight)) + '; ' + (word.code || '(empty)') + ' (' + word.length + ' digits)' : '0; impossible; omitted' };
      }),
      { label: 'Entropy per source letter', value: bitValue(r.entropy) },
      { label: 'Fixed-length digits per letter (possible letters only)', value: String(r.fixedLength) },
      { label: 'Mean digits per letter, coding one at a time (exact)', value: fraction(r.oneLength, r.total) },
      { label: 'Entropy of the independent block', value: bitValue(r.block * r.entropy) },
      { label: 'Mean digits per coded block (exact)', value: fraction(r.blockLength, r.blockTotal) },
      { label: 'Mean digits per letter, coding in blocks (exact)', value: fraction(r.blockLength, r.blockTotal * r.block) },
      { label: 'Assumptions', value: 'Known distribution and block size, no headers or noise. Impossible letters are not coded. Empty code is used only for a certain source with known count.' },
      { label: 'Precision', value: 'Logarithms shown to six decimals; absolute tolerance 0.000001 bits. Ticket weights, code words and mean lengths are exact.' },
    ];
  },
};

const choices = ['≈ 2.000000 bits', '≈ 1.750000 bits', '≈ 1.000000 bits'] as const;
const answer = runMathLab(mathLab, defaults(mathLab)).find(r => r.label === 'Entropy per source letter')?.value;
export const guess = makeGuess({
  question: 'A, B, C and D have chances 1/2, 1/4, 1/8 and 1/8. What is the average surprise of one letter?',
  choices,
  answer: choices.findIndex(choice => choice === answer),
  why: 'With the starting source, the surprises are 1, 2, 3 and 3 bits. Their probability-weighted average is 7/4 bits, not the 2 digits needed by an equal-length code.',
});
