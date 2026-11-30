// A qubit in |+> waits for a window of length T while its frequency wobbles.
// Ideal instantaneous X pi pulses are applied at (j - 1/2) T / n, j = 1..n (CPMG timing).
// The pulses flip the sign of the phase picked up afterwards: phase = T * integral of s(u) delta(u) du,
// with s = +1, -1, ... switching at each pulse. For Gaussian classical noise the final
// coherence is exp(-Var(phase) / 2). Pulse errors, finite pulse width and T1 decay are not modeled.
import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, InputError, type MathLab } from './math-lab.ts';

export const noises = ['static', 'drift', 'tone'] as const;
export type Noise = typeof noises[number];
export const pulseCounts = [0, 1, 2, 3, 4, 8, 16] as const;
export const strengths = ['0.5', '1', '2'] as const;
export const toneCycles = 4; // cycles per window

const labels: Record<Noise, string> = {
  static: 'Static offset: the same detuning for the whole window',
  drift: 'Linear drift: the detuning grows steadily from 0 to its end value',
  tone: 'Wobble: a detuning oscillating 4 cycles per window',
};

/** Segments [start, end, sign] of the switching function for n pulses. */
function segments(n: number): [number, number, number][] {
  const t = [0];
  for (let j = 1; j <= n; j++) t.push((j - 0.5) / n);
  t.push(1);
  return t.slice(0, -1).map((a, i) => [a, t[i + 1], i % 2 === 0 ? 1 : -1]);
}
const twoPi = 2 * Math.PI;
const integrals = {
  one: (a: number, b: number) => b - a,
  u: (a: number, b: number) => (b * b - a * a) / 2,
  cos: (a: number, b: number) => (Math.sin(twoPi * toneCycles * b) - Math.sin(twoPi * toneCycles * a)) / (twoPi * toneCycles),
  sin: (a: number, b: number) => -(Math.cos(twoPi * toneCycles * b) - Math.cos(twoPi * toneCycles * a)) / (twoPi * toneCycles),
};
const weight = (n: number, g: (a: number, b: number) => number) => segments(n).reduce((s, [a, b, sg]) => s + sg * g(a, b), 0);

/** Overlap integrals of the switching function with the noise shapes. Their squares sum to Var / strength^2. */
export function overlaps(noise: Noise, n: number): number[] {
  if (!noises.includes(noise) || !pulseCounts.some(p => p === n)) throw new InputError('Choose a listed noise and pulse count.');
  if (noise === 'static') return [weight(n, integrals.one)];
  if (noise === 'drift') return [weight(n, integrals.u)];
  return [weight(n, integrals.cos), weight(n, integrals.sin)];
}
export function coherence(noise: Noise, n: number, strength: number): { sigma: number; coherence: number } {
  const sigma = strength * Math.sqrt(overlaps(noise, n).reduce((s, x) => s + x * x, 0));
  return { sigma, coherence: Math.exp(-sigma * sigma / 2) };
}

const f4 = (x: number) => (Math.abs(x) < 5e-10 ? 0 : x).toFixed(4);
export const mathLab: MathLab = {
  controls: [
    { key: 'noise', label: 'Noise on the qubit frequency', initial: 'static', options: noises.map(v => ({ value: v, label: labels[v] })) },
    { key: 'pulses', label: 'Evenly spaced π pulses n', initial: '1', options: pulseCounts.map(n => ({ value: String(n), label: n === 0 ? '0 (no pulses)' : String(n) })) },
    { key: 'strength', label: 'Noise strength (rad): rms detuning times window length (for the drift, the rms detuning at the end of the window)', initial: '2', options: strengths.map(v => ({ value: v, label: v })) },
  ],
  run: ({ noise, pulses, strength }) => {
    if (!strengths.includes(strength as typeof strengths[number])) throw new InputError('Choose a listed noise strength.');
    const nz = noise as Noise, n = Number(pulses), s = Number(strength);
    const free = coherence(nz, 0, s), pulsed = coherence(nz, n, s);
    const names = nz === 'tone' ? ['overlap with cos', 'overlap with sin'] : [nz === 'static' ? 'overlap with 1' : 'overlap with u'];
    const diff = pulsed.coherence - free.coherence;
    return [
      { label: 'Start', value: 'Qubit in |+⟩, ideal instantaneous π pulses about X, window T = 1.' },
      { label: 'Noise', value: labels[nz] + '; strength ' + strength + ' rad' },
      ...overlaps(nz, n).map((x, i) => ({ label: 'Switching ' + names[i], value: f4(x) })),
      { label: 'Phase spread, no pulses (rad)', value: f4(free.sigma) },
      { label: 'Coherence |⟨X⟩|, no pulses', value: f4(free.coherence) },
      { label: 'Phase spread, ' + n + ' pulses (rad)', value: f4(pulsed.sigma) },
      { label: 'Coherence |⟨X⟩|, ' + n + ' pulses', value: f4(pulsed.coherence) },
      { label: 'Effect of the pulses', value: Math.abs(diff) < 5e-5 ? 'No change' : diff > 0 ? 'Better' : 'Worse' },
      { label: 'Precision', value: 'Exact for Gaussian noise and ideal pulses, rounded to four decimal places.' },
    ];
  },
};

const choices = ['Goes up', 'Stays the same', 'Goes down'] as const;
const ask = runMathLab(mathLab, { noise: 'tone', pulses: '8', strength: '2' }).find(r => r.label === 'Effect of the pulses')!.value;
export const guess = makeGuess({
  question: 'A wobble at 4 cycles per window has rms strength 2 rad. Left alone it averages to zero over the window. Eight evenly spaced π pulses are added. What happens to the coherence?',
  choices, answer: ask === 'Better' ? 0 : ask === 'No change' ? 1 : 2,
  why: 'Set noise to the wobble and pulses to 8. Eight pulses flip the sign every 1/8 of the window, in step with the 4 cycle wobble. The flips line up with it and add it up instead of cancelling it.',
});

export { defaults, runMathLab };
