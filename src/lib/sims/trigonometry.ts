import { makeGuess } from '../guess.ts';
// A signed angle and its point on the real unit circle.
import { defaults, runMathLab, InputError, numericInput, type MathLab } from './math-lab.ts';

const DECIMAL_SCALE = 10n ** 16n;
// floor(4π × 10^16): exact cutoff for decimals with at most 16 places.
const RADIAN_LIMIT_SCALED = 125663706143591729n;

export function angleDetails(value: string, unit: string) {
  if (unit !== 'degrees' && unit !== 'radians') throw new InputError('Choose degrees or radians.');
  const text = numericInput(value);
  // Allow spaces only between complete tokens, never inside a number or "pi".
  const pi = unit === 'radians' ? /^([+-]?)\s*(?:(\d{1,6})\s*\*?\s*)?(?:π|pi)(?:\s*\/\s*(\d{1,6}))?$/i.exec(text) : null;
  const rangeError = 'Use an angle no larger than two full turns in either direction.';
  let input: number;
  if (pi) {
    const numerator = Number(pi[2] || '1'), denominator = Number(pi[3] || '1');
    if (!denominator) throw new InputError('The denominator must be nonzero.');
    if (numerator > 4 * denominator) throw new InputError(rangeError);
    input = (pi[1] === '-' ? -1 : 1) * (numerator / denominator) * Math.PI;
  } else {
    const decimal = /^[+-]?(?:(\d+)(?:\.(\d{0,16}))?|\.(\d{1,16}))$/.exec(text);
    if (!decimal) throw new InputError('Enter a decimal angle with at most 16 decimal places' +
      (unit === 'radians' ? ', or a multiple of π like π/2.' : '.'));
    const whole = (decimal[1] || '0').replace(/^0+(?=\d)/, '');
    if (whole.length > 3) throw new InputError(rangeError);
    const magnitude = BigInt(whole + (decimal[2] ?? decimal[3] ?? '').padEnd(16, '0'));
    if (magnitude > (unit === 'degrees' ? 720n * DECIMAL_SCALE : RADIAN_LIMIT_SCALED))
      throw new InputError(rangeError);
    input = Number(text); // Convert only after the exact range check.
  }
  const theta = unit === 'degrees' ? input * Math.PI / 180 : input;
  const degrees = unit === 'degrees' ? input : input * 180 / Math.PI;
  const cos = Math.cos(theta), sin = Math.sin(theta);
  const halfCos = Math.cos(theta / 2), halfSin = Math.sin(theta / 2);
  return { theta, degrees, cos, sin, halfCos, halfSin, cosSquared: (1 + cos) / 2, sinSquared: (1 - cos) / 2 };
}

const approx = (x: number) => '≈ ' + (Number(x.toFixed(10))).toString();

export const mathLab: MathLab = {
  controls: [
    { key: 'angle', label: 'Angle', initial: '90', hint: 'Enter a decimal angle within two full turns (up to 16 decimal places). In radians, you can also use π or π/2.' },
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
      { label: 'Numerical precision', value: 'Rounded to 10 decimal places; tested absolute tolerance 0.000000001 (runtime-dependent).' },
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
