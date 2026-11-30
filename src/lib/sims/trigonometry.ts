import { makeGuess } from '../guess.ts';
// A signed angle and its point on the real unit circle.
import { defaults, runMathLab, InputError, type MathLab } from './math-lab.ts';

export function angleDetails(value: string, unit: string) {
  const limit = unit === 'degrees' ? 720 : unit === 'radians' ? 4 * Math.PI : 0;
  if (!limit) throw new InputError('Choose degrees or radians.');
  const text = value.trim();
  const pi = unit === 'radians' ? /^([+-]?)(?:(\d{1,6})\*?)?(?:π|pi)(?:\/(\d{1,6}))?$/i.exec(text.replace(/\s+/g, '')) : null;
  if (!pi && !/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(text))
    throw new InputError('Enter a real number for the angle' + (unit === 'radians' ? ', or a multiple of π like π/2.' : '.'));
  const input = pi ? (pi[1] === '-' ? -1 : 1) * Number(pi[2] || '1') * Math.PI / Number(pi[3] || '1') : Number(text);
  if (!Number.isFinite(input) || Math.abs(input) > limit)
    throw new InputError('Use an angle no larger than two full turns in either direction.');
  const theta = unit === 'degrees' ? input * Math.PI / 180 : input;
  const degrees = unit === 'degrees' ? input : input * 180 / Math.PI;
  const cos = Math.cos(theta), sin = Math.sin(theta);
  const halfCos = Math.cos(theta / 2), halfSin = Math.sin(theta / 2);
  return { theta, degrees, cos, sin, halfCos, halfSin, cosSquared: (1 + cos) / 2, sinSquared: (1 - cos) / 2 };
}

const approx = (x: number) => '≈ ' + (Number(x.toFixed(10))).toString();

export const mathLab: MathLab = {
  controls: [
    { key: 'angle', label: 'Angle', initial: '90', hint: 'Enter a decimal angle within two full turns. In radians, you can also use π or π/2.' },
    { key: 'unit', label: 'Unit', initial: 'degrees', options: [
      { value: 'degrees', label: 'Degrees' }, { value: 'radians', label: 'Radians' },
    ] },
  ],
  run: ({ angle, unit }) => {
    const a = angleDetails(angle, unit);
    return [
      { label: 'Angle in degrees', value: approx(a.degrees) + '°' },
      { label: 'Angle in radians', value: approx(a.theta) },
      { label: 'Horizontal coordinate cos θ', value: approx(a.cos) },
      { label: 'Vertical coordinate sin θ', value: approx(a.sin) },
      { label: 'cos(θ/2)', value: approx(a.halfCos) },
      { label: 'sin(θ/2)', value: approx(a.halfSin) },
      { label: 'cos²(θ/2) from (1 + cos θ)/2', value: approx(a.cosSquared) },
      { label: 'sin²(θ/2) from (1 − cos θ)/2', value: approx(a.sinSquared) },
      { label: 'Numerical precision', value: 'Rounded to 10 decimal places; absolute tolerance 0.000000001.' },
    ];
  },
};

const guessValue = runMathLab(mathLab, defaults(mathLab)).find(row => row.label === "cos²(θ/2) from (1 + cos θ)/2")?.value;
const guessChoices = ["≈ 0", "≈ 0.7071067812", "≈ 0.5"] as const;
export const guess = makeGuess({
  question: "At θ = 90°, what is cos²(θ/2)?",
  choices: guessChoices,
  answer: guessChoices.findIndex(choice => choice === guessValue),
  why: "At the starting angle of 90°, the half angle is 45°; its cosine is 1/√2, whose square is 1/2.",
});
