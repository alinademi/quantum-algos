// Readout of a qubit whose signal is a noisy, time-averaged number (the dispersive
// readout of a superconducting qubit, after amplification). A toy model, not a device.
//
// The averaged signal q has mean m_g for |0> and m_e for |1>, with equal Gaussian
// noise of width sigma. The gap in noise widths is D = (m_e - m_g)/sigma. For white
// noise, D grows like sqrt(time): D = D1 * sqrt(tau / T1), where D1 is the gap
// reached after a readout time of one T1. A threshold at the midpoint assigns the
// result. Prepared |1> decays to |0> at a random time t (exponential, mean T1). If it
// decays at t < tau, the average has mean m_g + (m_e - m_g) t / tau.
import { makeGuess } from '../guess.ts';
import { defaults, InputError, type MathLab } from './math-lab.ts';

const times = ['0.002', '0.005', '0.01', '0.02', '0.05', '0.1', '0.3'];
const signals = ['30', '60', '120'];

// Standard normal tail P(N > x), accurate to about 1e-15 relative.
export function upperTail(x: number): number {
  if (x < 0) return 1 - upperTail(-x);
  if (x < 3) {
    // erf by its Maclaurin series, erf(z) = 2/sqrt(pi) sum (-1)^n z^(2n+1) / (n! (2n+1)), z = x/sqrt(2)
    const z = x / Math.SQRT2;
    let term = z, sum = z;
    for (let n = 1; n < 200; n++) {
      term *= -z * z / n;
      const add = term / (2 * n + 1);
      sum += add;
      if (Math.abs(add) < 1e-18) break;
    }
    return 0.5 * (1 - 2 / Math.sqrt(Math.PI) * sum);
  }
  // Continued fraction for the Mills ratio: Q(x) = phi(x) / (x + 1/(x + 2/(x + 3/(x + ...))))
  let f = x;
  for (let k = 200; k >= 1; k--) f = x + k / f;
  return Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI) / f;
}
const cdf = (x: number) => upperTail(-x);

export function readout(tauOverT1: number, d1: number) {
  if (!times.includes(String(tauOverT1)) || !signals.includes(String(d1)))
    throw new InputError('Choose a listed readout time and signal strength.');
  const a = tauOverT1; // readout time in units of T1
  const gap = d1 * Math.sqrt(a);
  const overlap = upperTail(gap / 2); // P(read 1 | prepared 0) and the overlap part of P(read 0 | prepared 1)
  // P(read 0 | prepared 1) = e^-a cdf(-D/2) + int_0^a e^-s cdf(D (1/2 - s/a)) ds  (s = t/T1)
  // Composite Simpson on [0, a]; the integrand is smooth, with a step of width about 1/D.
  const n = 20000, h = a / n;
  const f = (s: number) => Math.exp(-s) * cdf(gap * (0.5 - s / a));
  let sum = f(0) + f(a);
  for (let i = 1; i < n; i++) sum += f(i * h) * (i % 2 ? 4 : 2);
  const p0given1 = Math.exp(-a) * overlap + sum * h / 3;
  const p1given0 = overlap;
  const fidelity = 1 - p1given0 - p0given1;
  return {
    gap, p1given0, p0given1, fidelity,
    overlapError: p1given0 + overlap,          // total error if the qubit could not decay
    decayError: p0given1 - overlap,            // extra error from decay during the readout
    averageAssignment: 1 - (p1given0 + p0given1) / 2,
    decayBefore: 1 - Math.exp(-a),
  };
}

const approx = (v: number) => '≈ ' + Number(v.toPrecision(5));
const percent = (v: number) => '≈ ' + Number((100 * v).toPrecision(4)) + '%';

export const mathLab: MathLab = {
  controls: [
    { key: 'time', label: 'Readout time (in units of T1)', initial: '0.01', options: times.map(value => ({ value, label: value })) },
    { key: 'signal', label: 'Signal strength: gap in noise widths after a readout time of one T1', initial: '60', options: signals.map(value => ({ value, label: value })) },
  ],
  run: ({ time, signal }) => {
    if (!times.includes(time) || !signals.includes(signal)) throw new InputError('Choose a listed readout time and signal strength.');
    const r = readout(+time, +signal);
    return [
      { label: 'Prepared states', value: '|0⟩ and |1⟩, each half the time, ideal preparation' },
      { label: 'Gap between the two signal averages, in noise widths', value: approx(r.gap) },
      { label: 'P(read 1 | prepared 0), overlap only', value: percent(r.p1given0) },
      { label: 'P(read 0 | prepared 1), overlap and decay', value: percent(r.p0given1) },
      { label: 'Error from overlap alone (sum of both overlap tails)', value: percent(r.overlapError) },
      { label: 'Extra error from decay during the readout', value: percent(r.decayError) },
      { label: 'Fidelity F = 1 − P(1|0) − P(0|1)', value: percent(r.fidelity) },
      { label: 'Average assignment fidelity 1 − (P(1|0) + P(0|1))/2', value: percent(r.averageAssignment) },
      { label: 'Chance that |1⟩ decays before the readout ends', value: percent(r.decayBefore) },
      { label: 'Precision', value: 'Rounded to 4 or 5 significant digits. Tested against separate numerical integration and a seeded random simulation.' },
    ];
  },
};

const start = defaults(mathLab);
// Independent facts used for the choices: at the start the decay error (about 0.5%)
// is larger than the overlap error (about 0.3%), so doubling the time raises the error.
const now = readout(+start.time, +start.signal);
const later = readout(+start.time * 2, +start.signal);
export const guess = makeGuess({
  question: 'At the starting settings the readout takes 0.01 T1. Double the readout time to 0.02 T1. What happens to the total error, 1 − F?',
  choices: ['It falls, because more signal is collected', 'It rises, because the qubit has more time to decay', 'It stays the same'],
  answer: later.fidelity > now.fidelity ? 0 : later.fidelity < now.fidelity ? 1 : 2,
  why: 'More time shrinks the overlap error, but a qubit in |1⟩ is more likely to decay during the readout. At these settings the decay grows more than the overlap shrinks. Try 0.002 T1 and 0.3 T1 to see both extremes.',
});
