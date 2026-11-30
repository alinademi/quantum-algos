import { makeGuess } from '../guess.ts';
// Spherical coordinates in the Bloch convention: theta polar, phi azimuth.
import { defaults, runMathLab, InputError, type MathLab } from './math-lab.ts';

export type Point3 = [number, number, number];

export function toCartesian(r: number, theta: number, phi: number): Point3 {
  if (!Number.isFinite(r) || r < 0) throw new InputError('Radius must be a finite nonnegative number.');
  if (!Number.isFinite(theta) || theta < 0 || theta > Math.PI)
    throw new InputError('The polar angle must be from zero to pi radians.');
  if (!Number.isFinite(phi)) throw new InputError('Azimuth must be a finite angle.');
  if (r === 0) return [0, 0, 0];
  // Exact pole cases prevent trig rounding from producing a spurious azimuth.
  if (theta === 0) return [0, 0, r];
  if (theta === Math.PI) return [0, 0, -r];
  const h = r * Math.sin(theta);
  return [h * Math.cos(phi), h * Math.sin(phi), r * Math.cos(theta)];
}

export function toSpherical([x, y, z]: Point3) {
  if (![x, y, z].every(Number.isFinite)) throw new InputError('Cartesian coordinates must be finite.');
  const h = Math.hypot(x, y), r = Math.hypot(h, z);
  if (!Number.isFinite(r)) throw new InputError('The radius is too large to represent.');
  if (r === 0) return { r, theta: null, phi: null };
  const a = h === 0 ? null : Math.atan2(y, x);
  const wrapped = a === null ? null : a < 0 ? a + 2 * Math.PI : a;
  // A very small negative angle can round up to 2π after wrapping.
  const phi = wrapped === null ? null : wrapped >= 2 * Math.PI || wrapped === 0 ? 0 : wrapped;
  return { r, theta: Math.atan2(h, z), phi };
}

const degreesToRadians = (d: number) => d / 180 * Math.PI;
const radiansToDegrees = (t: number) => t / Math.PI * 180;
const fmt = (x: number) => Number(x.toFixed(10)).toString();
const angle = (a: number | null, azimuth = false) => {
  if (a === null) return 'Undefined';
  const rounded = fmt(radiansToDegrees(a));
  return '≈ ' + (azimuth && rounded === '360' ? '0' : rounded) + '°';
};

function decimal(s: string, label: string, low: number, high: number) {
  if (!/^[+-]?(?:\d{1,4}(?:\.\d{0,6})?|\.\d{1,6})$/.test(s.trim()))
    throw new InputError(label + ' must be a decimal number with at most six decimal places.');
  const n = Number(s);
  if (!Number.isFinite(n) || n < low || n > high) throw new InputError(label + ' must be between ' + low + ' and ' + high + '.');
  return n;
}

export const mathLab: MathLab = {
  controls: [
    { key: 'r', label: 'Radius R', initial: '1', hint: 'From 0 to 100.' },
    { key: 'theta', label: 'Polar angle θ (degrees)', initial: '90', hint: 'From 0° at the north pole to 180° at the south pole.' },
    { key: 'phi', label: 'Azimuth φ (degrees)', initial: '90', hint: 'From −720° to 720°. Rotates from positive x toward positive y.' },
  ],
  run: ({ r, theta, phi }) => {
    const radius = decimal(r, 'Radius', 0, 100), t = degreesToRadians(decimal(theta, 'Polar angle', 0, 180)),
      p = degreesToRadians(decimal(phi, 'Azimuth', -720, 720));
    const point = toCartesian(radius, t, p), recovered = toSpherical(point);
    return [
      { label: 'Cartesian point (x, y, z)', value: '≈ (' + point.map(fmt).join(', ') + ')' },
      { label: 'Recovered radius', value: '≈ ' + fmt(recovered.r) },
      { label: 'Recovered polar angle θ', value: angle(recovered.theta) },
      { label: 'Recovered azimuth φ (modulo 360°)', value: angle(recovered.phi, true) },
      { label: 'Squared distance from origin', value: '≈ ' + fmt(point.reduce((s, x) => s + x * x, 0)) },
      { label: 'Numerical precision', value: 'Rounded to 10 decimal places; absolute tolerance 0.00000001 for coordinates, radius, squared distance and angles in degrees.' },
    ];
  },
};

const guessValue = runMathLab(mathLab, defaults(mathLab)).find(row => row.label === "Cartesian point (x, y, z)")?.value;
const guessChoices = ["≈ (0, 1, 0)", "≈ (1, 0, 0)", "≈ (0, 0, 1)"] as const;
export const guess = makeGuess({
  question: "For r = 1, θ = 90° and φ = 90°, where is the point?",
  choices: guessChoices,
  answer: guessChoices.findIndex(choice => choice === guessValue),
  why: "With these starting angles, θ puts the point in the xy plane and φ turns it toward +y.",
});
