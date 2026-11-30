// Exact bit calculations for three small classical block codes.
import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, InputError, type MathLab } from './math-lab.ts';

export type Scheme = 'parity' | 'repetition' | 'hamming';
const bitSum = (bits: string) => [...bits].reduce((sum, bit) => sum + Number(bit), 0);
const parity = (bits: string) => bitSum(bits) % 2;
function dataBits(data: string) {
  if (!/^[01]{4}$/.test(data)) throw new InputError('Message: enter exactly four bits, such as 1100.');
  return data;
}

export function encode(scheme: Scheme, data: string): string {
  const d = dataBits(data);
  if (scheme === 'parity') return d + parity(d);
  if (scheme === 'repetition') return [...d].map(bit => bit.repeat(3)).join('');
  const [a,b,c,e] = [...d].map(Number);
  return [a ^ b ^ e, a ^ c ^ e, a, b ^ c ^ e, b, c, e].join('');
}

function flip(word: string, positions: number[]) {
  return [...word].map((bit, i) => positions.includes(i + 1) ? String(1 - Number(bit)) : bit).join('');
}
function positions(text: string, n: number): number[] {
  const s = text.trim();
  if (s === '0') return [];
  if (!/^\d{1,2}(?:\s*,\s*\d{1,2})*$/.test(s)) throw new InputError('Flips: enter 0 for none or comma-separated positions, such as 1,2.');
  const values = s.split(',').map(Number);
  if (values.some(p => p < 1 || p > n) || new Set(values).size !== values.length)
    throw new InputError('Flips: use distinct positions from 1 to ' + n + ', or 0 alone for none.');
  return values;
}

export function distance(a: string, b: string): number {
  return [...a].filter((bit, i) => bit !== b[i]).length;
}
export function minDistance(scheme: Scheme): number {
  const words = Array.from({length: 16}, (_, i) => encode(scheme, i.toString(2).padStart(4, '0')));
  return Math.min(...words.flatMap((a, i) => words.slice(i + 1).map(b => distance(a,b))));
}

export function send(scheme: Scheme, data: string, errorPositions: string) {
  const sent = encode(scheme, data);
  const received = flip(sent, positions(errorPositions, sent.length));
  let check: string, candidate: string | null;
  if (scheme === 'parity') {
    check = String(parity(received));
    candidate = check === '0' ? received.slice(0,4) : null;
  } else if (scheme === 'repetition') {
    const groups = received.match(/.{3}/g)!;
    check = groups.map(g => String(Number(g[0] !== g[1])) + String(Number(g[1] !== g[2]))).join(' ');
    candidate = groups.map(g => bitSum(g) >= 2 ? '1' : '0').join('');
  } else {
    const syndrome = [...received].reduce((s, b, i) => b === '1' ? s ^ (i + 1) : s, 0);
    check = syndrome.toString(2).padStart(3, '0') + ' (position ' + syndrome + ')';
    const corrected = flip(received, syndrome ? [syndrome] : []);
    candidate = [2,4,5,6].map(i => corrected[i]).join('');
  }
  return { sent, received, check, candidate, success: candidate !== null && candidate === data };
}

export const mathLab: MathLab = {
  controls: [
    { key: 'scheme', label: 'Code', initial: 'hamming', options: [
      { value: 'parity', label: 'Even parity (5 bits)' }, { value: 'repetition', label: 'Three copies per bit (12 bits)' },
      { value: 'hamming', label: 'Hamming (7 bits)' },
    ]},
    { key: 'message', label: 'Four message bits', initial: '1100', hint: 'Four digits, only 0 and 1.' },
    { key: 'flips', label: 'Flipped positions (from left, starting at 1)', initial: '5', hint: '0 for none; comma-separated distinct positions otherwise.' },
  ],
  run: ({ scheme, message, flips }) => {
    if (!['parity','repetition','hamming'].includes(scheme)) throw new InputError('Choose a listed code.');
    const code = scheme as Scheme;
    const r = send(code, message, flips);
    const d = minDistance(code);
    return [
      { label: 'Message sent', value: message },
      { label: 'Encoded word', value: r.sent },
      { label: 'Word received', value: r.received },
      { label: code === 'hamming' ? 'Failed checks (4, 2, 1)' : code === 'repetition' ? 'Failed adjacent checks per triple' : 'Failed parity check', value: r.check },
      { label: 'Decoded message (candidate)', value: r.candidate ?? 'Error detected; no unique correction' },
      { label: 'Matches the original? (Lab knows it)', value: r.candidate === null ? 'No candidate' : r.success ? 'Yes' : 'No' },
      { label: 'Minimum distance of this code', value: String(d) },
      { label: 'Guaranteed detectable flips (check only)', value: String(d - 1) },
      { label: 'Guaranteed correctable flips', value: String(Math.floor((d - 1)/2)) },
    ];
  },
};
const choices = ['0111', '1100', '1000', 'Cannot identify one error'] as const;
const answer = runMathLab(mathLab, defaults(mathLab)).find(r => r.label === 'Decoded message (candidate)')?.value;
export const guess = makeGuess({
  question: 'Send 1100 with the Hamming code and flip position 5. What message does the decoder return?',
  choices,
  answer: choices.findIndex(c => c === answer),
  why: 'In the starting Hamming (7-bit) setting the failed checks give 101 in binary, marking position 5. Flipping it back restores all four message bits.',
});
