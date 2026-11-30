// Dephasing from classical Gaussian frequency noise with exponential correlation
// (Ornstein-Uhlenbeck): <d(t) d(0)> = sigma^2 exp(-|t|/tau_c). Time unit is the
// total wait T. The qubit phase error is phi = integral of s(t) d(t) dt, with
// s = 1 for a Ramsey run and s = +1 then -1 (switch at T/2) for a Hahn echo.
// Coherence is exp(-<phi^2>/2) for Gaussian noise.
import { makeGuess } from '../guess.ts';
import { defaults, InputError, type MathLab } from './math-lab.ts';

const corr = ['0.01', '0.1', '1', '10', '100'];
const strengths = ['0.5', '1', '2', '10'];

export function dephasing(tauC: number, sigmaT: number) {
  if (!corr.includes(String(tauC)) || !strengths.includes(String(sigmaT)))
    throw new InputError('Choose a listed correlation time and noise strength.');
  const x = 1 / tauC; // T / tau_c
  // expm1 keeps small differences exact enough when T << tau_c.
  // x - 1 + e^-x = x + expm1(-x); x - 3 + 4e^(-x/2) - e^-x = x + 4 expm1(-x/2) - expm1(-x).
  const ramseyVar = 2 * sigmaT ** 2 * tauC ** 2 * (x + Math.expm1(-x));
  const echoVar = 2 * sigmaT ** 2 * tauC ** 2 * (x + 4 * Math.expm1(-x / 2) - Math.expm1(-x));
  return {
    ramseyVar, echoVar,
    ramsey: Math.exp(-ramseyVar / 2), echo: Math.exp(-echoVar / 2),
    ratio: echoVar / ramseyVar,
    ramseyZero: (1 + Math.exp(-ramseyVar / 2)) / 2, echoZero: (1 + Math.exp(-echoVar / 2)) / 2,
  };
}

const approx = (v: number) => '≈ ' + Number(v.toPrecision(10));

export const mathLab: MathLab = {
  controls: [
    { key: 'tau', label: 'Noise correlation time (units of the total wait T)', initial: '10', options: corr.map(value => ({ value, label: value })) },
    { key: 'sigma', label: 'Noise strength: rms frequency offset times T (radians)', initial: '1', options: strengths.map(value => ({ value, label: value })) },
  ],
  run: ({ tau, sigma }) => {
    if (!corr.includes(tau) || !strengths.includes(sigma)) throw new InputError('Choose a listed correlation time and noise strength.');
    const r = dephasing(+tau, +sigma);
    return [
      { label: 'Start state for both runs', value: '|+⟩ (after an ideal preparation pulse)' },
      { label: 'Ramsey phase variance <φ²> (rad²)', value: approx(r.ramseyVar) },
      { label: 'Echo phase variance <φ²> (rad²)', value: approx(r.echoVar) },
      { label: 'Ramsey coherence after T', value: approx(r.ramsey) },
      { label: 'Echo coherence after T', value: approx(r.echo) },
      { label: 'Ideal chance of 0 after Ramsey analysis pulse', value: approx(r.ramseyZero) },
      { label: 'Ideal chance of 0 after echo analysis pulse', value: approx(r.echoZero) },
      { label: 'Echo variance divided by Ramsey variance', value: approx(r.ratio) },
      { label: 'Precision', value: 'Rounded to 10 significant digits; variances tested against a numerical double integral to relative error 1e-4, coherences to absolute error 1e-5.' },
    ];
  },
};

const start = defaults(mathLab);
const m = dephasing(+start.tau, +start.sigma);
export const guess = makeGuess({
  question: 'The frequency noise changes slowly: its correlation time is 10 times the total wait, and the rms frequency offset times the wait is 1 radian. What does the echo do to the coherence at the end?',
  choices: ['Lowers it', 'Leaves it about the same', 'Raises it a lot'],
  answer: m.echo < m.ramsey - 0.05 ? 0 : m.echo > m.ramsey + 0.2 ? 2 : 1,
  why: 'Slow noise looks almost constant during one run, so the half turn in the middle cancels most of it. Set the correlation time to 0.01 to see fast white-like noise in this model, which the echo barely reduces.',
});
