// Exact gate counts for a single routed CNOT in three idealized graphs.
import { makeGuess } from '../guess.ts';
import { InputError, defaults, runMathLab, type MathLab } from './math-lab.ts';

type Layout = 'grid' | 'heavy-hex' | 'all';
type Edge = [number, number];
const sites = Array.from({ length: 12 }, (_, i) => i);

function edges(layout: Layout): Edge[] {
  if (layout === 'grid') {
    const out: Edge[] = [];
    for (const i of sites) {
      if (i % 4 < 3) out.push([i, i + 1]);
      if (i < 8) out.push([i, i + 4]);
    }
    return out;
  }
  if (layout === 'heavy-hex') return sites.map(i => [i, (i + 1) % 12]);
  if (layout === 'all') return sites.flatMap(i => sites.filter(j => j > i).map(j => [i, j] as Edge));
  throw new InputError('Choose a listed layout.');
}

export function route(layout: Layout, start: number, end: number) {
  if (!sites.includes(start) || !sites.includes(end) || start === end) {
    throw new InputError('Choose two different sites from 0 to 11.');
  }
  const links = edges(layout);
  const queue = [[start]], seen = new Set([start]);
  for (const path of queue) {
    const last = path.at(-1)!;
    if (last === end) {
      const keepSwaps = path.length - 2;
      return { path, keepSwaps, restoreSwaps: 2 * keepSwaps, restoreCnots: 6 * keepSwaps + 1 };
    }
    for (const [a, b] of links) {
      const next = a === last ? b : b === last ? a : -1;
      if (next >= 0 && !seen.has(next)) {
        seen.add(next);
        queue.push([...path, next]);
      }
    }
  }
  throw new Error('The example graph is disconnected.');
}

const siteOptions = sites.map(i => ({ value: String(i), label: 'q' + i }));
const layoutOptions = [
  { value: 'grid', label: '3 × 4 rectangular grid' },
  { value: 'heavy-hex', label: 'One heavy-hex cell' },
  { value: 'all', label: 'All-to-all' },
];
export const mathLab: MathLab = {
  controls: [
    { key: 'layout', label: 'Layout (12 modeled sites)', initial: 'grid', options: layoutOptions },
    { key: 'start', label: 'Initial control site', initial: '0', options: siteOptions },
    { key: 'end', label: 'Initial target site', initial: '6', options: siteOptions, hint: 'Choose a different site.' },
  ],
  run: ({ layout, start, end }) => {
    const r = route(layout as Layout, Number(start), Number(end));
    return [
      { label: 'Shortest path', value: r.path.map(q => 'q' + q).join(' → ') },
      { label: 'Shortest distance (links)', value: String(r.path.length - 1) },
      { label: 'SWAPs (leave new layout)', value: String(r.keepSwaps) },
      { label: 'SWAPs (restore layout)', value: String(r.restoreSwaps) },
      { label: 'CNOTs (restore layout)', value: String(r.restoreCnots) },
    ];
  },
};

const guessChoices = ['2', '3', '4', '6'] as const;
const guessValue = runMathLab(mathLab, defaults(mathLab)).find(row => row.label === 'SWAPs (restore layout)')?.value;
export const guess = makeGuess({
  question: 'In the starting grid, how many SWAPs does our route need to perform the CNOT from q0 to q6 and restore the layout?',
  choices: guessChoices,
  answer: guessChoices.findIndex(choice => choice === guessValue),
  why: 'On the 3 × 4 grid with q0 and q6, a shortest path has three links. Two SWAPs make the control a neighbor of the target, and two undo those SWAPs.',
});
