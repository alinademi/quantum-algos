// Resource model for one surface-code logical qubit, from the empirical fit of
// Fowler et al. (2012), Sec. VII, Eq. 11 (logical X errors only, footnote 14); Fig. 6 and n_q in Sec. VII A:
//   P_L = 0.03 (p / p_th)^((d+1)/2)  per surface code cycle, odd d, p < p_th,
//   p_th = 0.57% per step in their circuit noise model, and (2d-1)^2 physical qubits.
// It is a fit for one noise model and one decoder, not a hardware forecast.
import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, InputError, type MathLab } from './math-lab.ts';

export const pth = 0.0057, prefactor = 0.03, maxDistance = 1001;
export const pOptions = ['0.05', '0.1', '0.2', '0.3', '0.5', '0.7'] as const; // percent per step
export const targets = ['1e-6', '1e-9', '1e-12', '1e-15'] as const;

export const logicalError = (d: number, p: number) => prefactor * (p / pth) ** ((d + 1) / 2);
export const dataAndMeasureQubits = (d: number) => (2 * d - 1) ** 2;

/** Smallest odd distance with P_L at most the target, or null when p is not below threshold or d would exceed the cap. */
export function smallestDistance(p: number, target: number): number | null {
  if (!(p < pth)) return null;
  for (let d = 3; d <= maxDistance; d += 2) if (logicalError(d, p) <= target) return d;
  return null;
}
export function plan(percent: string, target: string) {
  if (!pOptions.some(x => x === percent) || !targets.some(x => x === target))
    throw new InputError('Choose a listed error rate and target.');
  const p = Number(percent) / 100, t = Number(target);
  const d = smallestDistance(p, t);
  return { p, t, ratio: p / pth, d, qubits: d === null ? null : dataAndMeasureQubits(d) };
}

const sci = (x: number) => x.toExponential(2).replace('e-', ' × 10^-').replace('e+', ' × 10^');
export const mathLab: MathLab = {
  controls: [
    { key: 'p', label: 'Physical error rate p per step', initial: '0.1', options: pOptions.map(v => ({ value: v, label: v + '%' })) },
    { key: 'target', label: 'Target logical X error per cycle', initial: '1e-12', options: targets.map(v => ({ value: v, label: v.replace('e-', ' × 10^-') })) },
  ],
  run: ({ p, target }) => {
    const r = plan(p, target);
    const above = r.ratio >= 1;
    const rows = [
      { label: 'Model', value: 'Fit logical X error P_L = 0.03 (p/p_th)^((d+1)/2) per cycle, p_th = 0.57% per step, (2d−1)² qubits. Fowler et al. 2012 noise model, matching decoder.' },
      { label: 'Ratio p / p_th', value: r.ratio.toFixed(3) },
    ];
    for (const d of [3, 7, 11, 25]) rows.push({ label: 'Logical X error per cycle, d = ' + d + ' (' + dataAndMeasureQubits(d) + ' qubits)', value: above ? 'Not given: p is not below the threshold of this model' : sci(logicalError(d, r.p)) });
    if (above) rows.push({ label: 'Result', value: 'In this model, above the threshold a larger distance does not lower the logical error. No qubit count reaches the target.' });
    else if (r.d === null) rows.push({ label: 'Result', value: 'No odd distance up to ' + maxDistance + ' reaches the target.' });
    else rows.push(
      { label: 'Smallest odd distance d', value: String(r.d) },
      { label: 'Physical qubits for one logical qubit', value: String(r.qubits) },
      { label: 'Logical X error per cycle at that d', value: sci(logicalError(r.d, r.p)) },
      { label: 'Logical qubits that fit in 1,000 physical qubits', value: String(Math.floor(1000 / r.qubits!)) },
      { label: 'Logical qubits that fit in 1,000,000 physical qubits', value: String(Math.floor(1e6 / r.qubits!)) },
    );
    rows.push({ label: 'Precision', value: 'Closed-form values; three significant digits. A fit, not a measurement.' });
    return rows;
  },
};

const choices = ['About 10', 'About 100', 'About 3,000', 'About 3 million'] as const;
const nominal = [10, 100, 3000, 3e6];
const asked = plan('0.1', '1e-12').qubits!;
export const guess = makeGuess({
  question: 'Physical error 0.1% per step. How many physical qubits make one logical qubit with 10^-12 logical X error per cycle, in this surface-code model?',
  choices, answer: nominal.reduce((best, v, i) => (Math.abs(Math.log(asked / v)) < Math.abs(Math.log(asked / nominal[best])) ? i : best), 0),
  why: 'Set p to 0.1% and the target to 10^-12. The model needs distance 27, which is 53 × 53 = 2809 qubits. At 0.5% it needs far more.',
});
export { defaults, runMathLab };
