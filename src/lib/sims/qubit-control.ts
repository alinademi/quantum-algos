// Ideal coherent two-level drive in a rotating frame (rotating-wave approximation).
// Angular rates are in units of the flat-drive reference rate; time is in its inverse.
import { makeGuess } from '../guess.ts';
import { defaults, InputError, type MathLab } from './math-lab.ts';

const shapes = ['flat', 'rising', 'falling'] as const;
export type Shape = typeof shapes[number];
const envelopes: Record<Shape, [number, number]> = {
  flat: [1, 1], rising: [0.5, 1.5], falling: [1.5, 0.5],
};
const lengths = ['0', '0.25', '0.5', '1', '1.5', '2'];
const phases = ['0', '90', '180', '270'];
const detunings = ['-1', '0', '0.5', '1'];

export function drivePulse(shape: Shape, length: number, phase: number, delta: number) {
  if (!shapes.includes(shape) || !lengths.includes(String(length)) || !phases.includes(String(phase)) || !detunings.includes(String(delta)))
    throw new InputError('Choose a listed pulse shape, length, phase and detuning.');
  const duration = Math.PI * length, phi = Math.PI * phase / 180;
  // Two constant-amplitude segments of equal duration. Their mean is 1.
  let x = 0, y = 0, z = 1;
  for (const amplitude of envelopes[shape]) {
    const rate = Math.hypot(amplitude, delta);
    const nx = amplitude * Math.cos(phi) / rate;
    const ny = amplitude * Math.sin(phi) / rate;
    const nz = delta / rate;
    const angle = rate * duration / 2, co = Math.cos(angle), si = Math.sin(angle);
    const dot = nx * x + ny * y + nz * z;
    // Rodrigues rotation of the Bloch vector by the Hamiltonian's angular velocity.
    [x,y,z] = [
      x * co + (ny * z - nz * y) * si + nx * dot * (1 - co),
      y * co + (nz * x - nx * z) * si + ny * dot * (1 - co),
      z * co + (nx * y - ny * x) * si + nz * dot * (1 - co),
    ];
  }
  // Repair floating-point roundoff at the probability endpoints only.
  const p1 = Math.max(0, Math.min(1, (1 - z) / 2));
  const [a, b] = envelopes[shape];
  return { x, y, z, p0: 1 - p1, p1, area: (a + b) / 2 * duration };
}

const approx = (v: number) => '≈ ' + Number((Math.abs(v) < 1e-12 ? 0 : v).toPrecision(10));

export const mathLab: MathLab = {
  controls: [
    { key: 'shape', label: 'Pulse envelope (first half, second half)', initial: 'flat', options: [
      { value: 'flat', label: 'Flat: 1, 1' },
      { value: 'rising', label: 'Rising: 0.5, 1.5' },
      { value: 'falling', label: 'Falling: 1.5, 0.5' },
    ] },
    { key: 'length', label: 'Pulse length (units of flat resonant π time)', initial: '0.5', options: lengths.map(value => ({ value, label: value })) },
    { key: 'phase', label: 'Drive phase (degrees)', initial: '0', options: phases.map(value => ({ value, label: value + '°' })) },
    { key: 'detuning', label: 'Detuning (units of reference angular drive rate)', initial: '0', options: detunings.map(value => ({ value, label: value })) },
  ],
  run: ({shape, length, phase, detuning}) => {
    if (!shapes.includes(shape as Shape) || !lengths.includes(length) || !phases.includes(phase) || !detunings.includes(detuning))
      throw new InputError('Choose a listed pulse shape, length, phase and detuning.');
    const r = drivePulse(shape as Shape, +length, +phase, +detuning);
    return [
      { label: 'Initial state', value: '|0⟩' },
      { label: 'Transverse pulse area (radians)', value: approx(r.area) },
      { label: 'Final Bloch x', value: approx(r.x) },
      { label: 'Final Bloch y', value: approx(r.y) },
      { label: 'Final Bloch z', value: approx(r.z) },
      { label: 'Ideal chance of 0', value: approx(r.p0) },
      { label: 'Ideal chance of 1', value: approx(r.p1) },
      { label: 'Precision', value: 'Numerical values rounded to 10 significant digits; near-zero values below 1e-12 shown as zero. Tested to absolute error 1e-9.' },
    ];
  },
};

const start = defaults(mathLab);
const outcome = drivePulse(start.shape as Shape, +start.length, +start.phase, +start.detuning);
export const guess = makeGuess({
  question: 'At the starting settings, a flat resonant pulse lasts half the time needed to flip |0⟩ to |1⟩. What is the ideal chance of reading 1?',
  choices: ['0', '1/2', '1'],
  answer: [0, 0.5, 1].findIndex(p => Math.abs(p - outcome.p1) < 1e-10),
  why: 'A resonant half-length pulse rotates the Bloch vector by π/2. The arrow is on the equator, so 0 and 1 are equally likely.',
});
