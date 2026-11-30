// A signed angle and its point on the real unit circle.
import { InputError, type MathLab } from './math-lab.ts';

export function angleDetails(value: string, unit: string) {
  const limit = unit === 'degrees' ? 720 : unit === 'radians' ? 4 * Math.PI : 0;
  if (!limit) throw new InputError('Choose degrees or radians.');
  if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(value.trim()))
    throw new InputError('Enter a real number for the angle.');
  const input = Number(value);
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
    { key: 'angle', label: 'Angle', initial: '90', hint: 'Enter a decimal number within two full turns in either direction.' },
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
