// Ideal decay model in units of T1: amplitude damping at zero temperature,
// independent exponential pure dephasing, and Gaussian quasi-static detuning.
import { makeGuess } from '../guess.ts';
import { defaults, InputError, type MathLab } from './math-lab.ts';

const times = ['0', '0.25', '0.5', '1', '2', '4'];
const rates = ['0', '0.5', '1'];
const offsets = ['0', '0.5', '1', '2'];

export function decayModel(t: number, gammaPhi: number, sigma: number) {
  if (!times.includes(String(t)) || !rates.includes(String(gammaPhi)) || !offsets.includes(String(sigma)))
    throw new InputError('Choose a listed time, dephasing rate and detuning spread.');
  const gamma2 = 0.5 + gammaPhi;
  const excited = Math.exp(-t);
  const echoContrast = Math.exp(-gamma2 * t);
  const ramseyContrast = echoContrast * Math.exp(-0.5 * (sigma * t) ** 2);
  // Positive root of gamma2 * t + sigma^2 * t^2 / 2 = 1.
  const t2star = 2 / (gamma2 + Math.sqrt(gamma2 ** 2 + 2 * sigma ** 2));
  return {
    excited, ramseyContrast, echoContrast,
    ramseyZero: (1 + ramseyContrast) / 2, echoZero: (1 + echoContrast) / 2,
    t2: 1 / gamma2, t2star,
  };
}

const approx = (v: number) => '≈ ' + Number(v.toPrecision(10));

export const mathLab: MathLab = {
  controls: [
    { key: 'time', label: 'Total wait (units of T1)', initial: '1', options: times.map(value => ({ value, label: value })) },
    { key: 'rate', label: 'Pure dephasing rate (units of 1/T1)', initial: '0', options: rates.map(value => ({ value, label: value })) },
    { key: 'sigma', label: 'Slow detuning spread (radians per T1)', initial: '1', options: offsets.map(value => ({ value, label: value })) },
  ],
  run: ({ time, rate, sigma }) => {
    if (!times.includes(time) || !rates.includes(rate) || !offsets.includes(sigma))
      throw new InputError('Choose a listed time, dephasing rate and detuning spread.');
    const r = decayModel(+time, +rate, +sigma);
    return [
      { label: 'Decay: starting state', value: '|1⟩' },
      { label: 'Ideal chance of 1 after decay', value: approx(r.excited) },
      { label: 'Ramsey and echo: starting state', value: '|+⟩ (after preparation pulse)' },
      { label: 'Ramsey contrast', value: approx(r.ramseyContrast) },
      { label: 'Echo contrast', value: approx(r.echoContrast) },
      { label: 'Ideal chance of 0 after Ramsey analysis pulse', value: approx(r.ramseyZero) },
      { label: 'Ideal chance of 0 after echo analysis pulse', value: approx(r.echoZero) },
      { label: 'Ramsey 1/e time (T2*) in units of T1', value: approx(r.t2star) },
      { label: 'Echo 1/e time (T2) in units of T1', value: approx(r.t2) },
      { label: 'Precision', value: 'Numerical values rounded to 10 significant digits; tested to absolute error 1e-9.' },
    ];
  },
};

const start = defaults(mathLab);
const model = decayModel(+start.time, +start.rate, +start.sigma);
export const guess = makeGuess({
  question: 'At the starting settings, after a total wait of one T1, which sequence leaves greater ideal interference contrast?',
  choices: ['Ramsey', 'Echo', 'Both equal'],
  answer: model.ramseyContrast > model.echoContrast ? 0 : model.echoContrast > model.ramseyContrast ? 1 : 2,
  why: 'With a slow detuning spread of 1 radian per T1 and no fast pure dephasing, the echo applies a half turn about X midway and cancels the static phase shifts. Energy loss still reduces the contrast.',
});
